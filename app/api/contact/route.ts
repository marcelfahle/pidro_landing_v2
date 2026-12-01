import { NextRequest, NextResponse } from "next/server";

interface ContactBody {
  reply_email?: string;
  name?: string;
  topic?: string;
  page?: string;
  lang?: string;
  body?: string;
  // Honeypot field: real humans never fill this.
  website?: string;
}

export async function POST(req: NextRequest) {
  let payload: ContactBody;
  try {
    payload = (await req.json()) as ContactBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  // Silently swallow bot submissions that fill the hidden honeypot field.
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const replyEmail = (payload.reply_email ?? "").trim();
  const message = (payload.body ?? "").trim();

  if (!replyEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyEmail)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 422 },
    );
  }

  if (message.length < 3) {
    return NextResponse.json(
      { error: "Please write a short message." },
      { status: 422 },
    );
  }

  const backendOrigin = (
    process.env.PIDRO_BACKEND_ORIGIN || "https://app.pidro.online"
  ).replace(/\/$/, "");

  const forwardHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    forwardHeaders["x-forwarded-for"] = forwardedFor;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(`${backendOrigin}/api/v1/contact`, {
      method: "POST",
      headers: forwardHeaders,
      signal: controller.signal,
      body: JSON.stringify({
        reply_email: replyEmail.slice(0, 160),
        name: (payload.name ?? "").trim().slice(0, 80),
        topic: (payload.topic ?? "").trim().slice(0, 40),
        page: (payload.page ?? "/contact").trim().slice(0, 120),
        lang: payload.lang === "sv" ? "sv" : "en",
        body: message.slice(0, 5000),
      }),
    });

    if (res.status === 201 || res.status === 200 || res.status === 204) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    if (res.status === 429) {
      return NextResponse.json(
        { error: "Too many messages sent recently. Please wait a little and try again." },
        { status: 429 },
      );
    }

    if (res.status === 422) {
      return NextResponse.json(
        { error: "Please check your email address and message." },
        { status: 422 },
      );
    }

    return NextResponse.json(
      { error: "Could not send your message right now. Please try again in a moment." },
      { status: 502 },
    );
  } catch {
    return NextResponse.json(
      { error: "Could not reach the Pidro server right now. Please try again shortly." },
      { status: 503 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
