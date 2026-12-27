// Password reset links from the old game's emails. The new game resets passwords
// itself; the token in the query belongs to the old game, so it is left behind.
export const dynamic = "force-static";

export function GET() {
  return new Response(null, {
    status: 308,
    headers: { Location: "https://play.pidro.online/forgot-password" },
  });
}
