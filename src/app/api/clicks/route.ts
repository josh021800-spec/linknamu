import { NextResponse, type NextRequest } from "next/server";
import { getClickCounts } from "@/lib/analytics";
import { findProfileBySlug, isClickable } from "@/lib/public-profile";
import { usernameSchema } from "@/lib/validators/username";

const NO_STORE = { "Cache-Control": "no-store" };

// GET /api/clicks?slug=… → { counts: { [linkId]: number } } for one page.
export async function GET(request: NextRequest) {
  const slug = usernameSchema.safeParse(
    request.nextUrl.searchParams.get("slug") ?? "",
  );
  if (!slug.success) {
    return NextResponse.json(
      { error: "잘못된 주소예요." },
      { status: 400, headers: NO_STORE },
    );
  }

  const profile = findProfileBySlug(slug.data);
  if (!profile) {
    return NextResponse.json(
      { error: "페이지를 찾을 수 없어요." },
      { status: 404, headers: NO_STORE },
    );
  }

  try {
    const ids = profile.items.filter(isClickable).map((item) => item.id);
    const counts = await getClickCounts(ids);
    return NextResponse.json({ counts }, { headers: NO_STORE });
  } catch (error) {
    console.error("getClickCounts failed", { slug: slug.data, error });
    return NextResponse.json(
      { error: "클릭 수를 불러오지 못했어요." },
      { status: 500, headers: NO_STORE },
    );
  }
}
