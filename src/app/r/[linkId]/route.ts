import { after, NextResponse, type NextRequest } from "next/server";
import { isBot, recordClick } from "@/lib/analytics";
import { clickTarget, findClickableItem } from "@/lib/public-profile";

// prd.md FR-31: count the click, then send the visitor on.
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ linkId: string }> },
) {
  const { linkId } = await params;
  const item = findClickableItem(linkId);
  if (!item) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const userAgent = request.headers.get("user-agent");
  const referer = request.headers.get("referer");
  if (!isBot(userAgent)) {
    // Recorded after the response so the redirect never waits on the DB
    // (claude.md 5, prd.md NFR 300ms).
    after(() =>
      recordClick(item.id, referer).catch((error: unknown) => {
        console.error("recordClick failed", { linkId: item.id, error });
      }),
    );
  }

  return NextResponse.redirect(clickTarget(item), {
    status: 302,
    headers: { "Cache-Control": "no-store" },
  });
}
