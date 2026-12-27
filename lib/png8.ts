import { deflateSync, inflateSync } from "node:zlib";

// next/og draws full-colour PNGs. A picture with a photo in it is then over a megabyte,
// and WhatsApp skips pictures over about 300 KB. This turns one into a 256-colour PNG
// (median cut, no dithering), which looks the same at a fraction of the size.

const SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

// An 8-bit RGBA PNG, not interlaced, as next/og writes them.
function decode(png: Buffer) {
  let at = 8;
  let width = 0;
  let height = 0;
  const data: Buffer[] = [];
  while (at < png.length) {
    const length = png.readUInt32BE(at);
    const type = png.toString("latin1", at + 4, at + 8);
    const body = png.subarray(at + 8, at + 8 + length);
    if (type === "IHDR") {
      width = body.readUInt32BE(0);
      height = body.readUInt32BE(4);
      if (body[8] !== 8 || body[9] !== 6 || body[12] !== 0) throw new Error("png8: not an 8-bit RGBA PNG");
    } else if (type === "IDAT") data.push(body);
    at += 12 + length;
  }
  const raw = inflateSync(Buffer.concat(data));
  const stride = width * 4;
  const px = new Uint8Array(height * stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const row = y * stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= 4 ? px[row + x - 4] : 0;
      const b = y > 0 ? px[row - stride + x] : 0;
      const c = x >= 4 && y > 0 ? px[row - stride + x - 4] : 0;
      const p = a + b - c;
      const paeth =
        Math.abs(p - a) <= Math.abs(p - b) && Math.abs(p - a) <= Math.abs(p - c) ? a : Math.abs(p - b) <= Math.abs(p - c) ? b : c;
      const predictor = [0, a, b, (a + b) >> 1, paeth][filter];
      px[row + x] = (raw[y * (stride + 1) + 1 + x] + predictor) & 255;
    }
  }
  return { width, height, px };
}

function chunk(type: string, body: Buffer) {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(body.length, 0);
  head.write(type, 4, "latin1");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), body])), 0);
  return Buffer.concat([head, body, crc]);
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(buf: Buffer) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// Colours are counted on 6 bits per channel. A box of colours is split at the median of
// its widest channel until there are enough boxes; each box's colour is the mean of its pixels.
export function toPalettePng(png: Buffer) {
  const image = decode(png);
  // A busy photo gets fewer colours, so the picture stays under 300 KB.
  for (const colours of [256, 128]) {
    const out = quantize(image, colours);
    if (out.length < 290_000) return out;
  }
  return quantize(image, 64);
}

function quantize({ width, height, px }: ReturnType<typeof decode>, colours: number) {
  const key = (i: number) => ((px[i] >> 2) << 12) | ((px[i + 1] >> 2) << 6) | (px[i + 2] >> 2);
  const count = new Map<number, number>();
  for (let i = 0; i < px.length; i += 4) count.set(key(i), (count.get(key(i)) ?? 0) + 1);

  const keys = Array.from(count.keys());
  const channel = (k: number, ch: number) => (k >> (12 - ch * 6)) & 63;
  type Box = { lo: number; hi: number; pixels: number; spread: number; axis: number };
  const measure = (lo: number, hi: number): Box => {
    const min = [63, 63, 63];
    const max = [0, 0, 0];
    let pixels = 0;
    for (let i = lo; i < hi; i++) {
      pixels += count.get(keys[i])!;
      for (let ch = 0; ch < 3; ch++) {
        min[ch] = Math.min(min[ch], channel(keys[i], ch));
        max[ch] = Math.max(max[ch], channel(keys[i], ch));
      }
    }
    const ranges = max.map((m, ch) => m - min[ch]);
    const axis = ranges.indexOf(Math.max(...ranges));
    return { lo, hi, pixels, spread: ranges[axis], axis };
  };
  const boxes = [measure(0, keys.length)];
  while (boxes.length < colours) {
    const box = boxes
      .filter((b) => b.hi - b.lo > 1)
      .sort((a, b) => b.pixels * b.spread - a.pixels * a.spread)[0];
    if (!box) break;
    const sorted = keys.slice(box.lo, box.hi).sort((a, b) => channel(a, box.axis) - channel(b, box.axis));
    sorted.forEach((k, i) => (keys[box.lo + i] = k));
    let seen = 0;
    let cut = box.lo + 1;
    while (cut < box.hi - 1 && (seen += count.get(keys[cut - 1])!) < box.pixels / 2) cut++;
    boxes.splice(boxes.indexOf(box), 1, measure(box.lo, cut), measure(cut, box.hi));
  }

  const palette = Buffer.alloc(boxes.length * 3);
  boxes.forEach((box, b) => {
    const sum = [0, 0, 0];
    for (let i = box.lo; i < box.hi; i++) {
      for (let ch = 0; ch < 3; ch++) sum[ch] += (channel(keys[i], ch) * 4 + 2) * count.get(keys[i])!;
    }
    for (let ch = 0; ch < 3; ch++) palette[b * 3 + ch] = Math.round(sum[ch] / box.pixels);
  });
  // Every colour takes the nearest one in the palette.
  const index = new Map<number, number>();
  for (const k of keys) {
    let best = 0;
    let bestDistance = Infinity;
    for (let b = 0; b < boxes.length; b++) {
      let distance = 0;
      for (let ch = 0; ch < 3; ch++) distance += (channel(k, ch) * 4 + 2 - palette[b * 3 + ch]) ** 2;
      if (distance < bestDistance) [best, bestDistance] = [b, distance];
    }
    index.set(k, best);
  }

  const rows = Buffer.alloc(height * (width + 1));
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) rows[y * (width + 1) + 1 + x] = index.get(key((y * width + x) * 4))!;
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([8, 3, 0, 0, 0], 8);
  return Buffer.concat([
    SIGNATURE,
    chunk("IHDR", header),
    chunk("PLTE", palette),
    chunk("IDAT", deflateSync(rows, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}
