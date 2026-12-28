// Shapes of what a public page (prd.md FR-30, 7-6) renders. These mirror the
// User/Link draft in prd.md section 8 until the Prisma schema exists.

export type Theme = "light" | "dark" | "color";

export type PublicLinkItem = {
  id: string;
  type: "link";
  title: string;
  url: string;
};

export type PublicHeaderItem = {
  id: string;
  type: "header";
  title: string;
};

export type PublicContactItem = {
  id: string;
  type: "contact";
  title: string;
  email: string;
};

export type PublicItem = PublicLinkItem | PublicHeaderItem | PublicContactItem;

export type PublicProfile = {
  slug: string;
  displayName: string;
  bio: string | null;
  avatarUrl: string | null;
  theme: Theme;
  items: PublicItem[];
};

// Placeholder content for the main page until real data is wired up.
export const DUMMY_PROFILE: PublicProfile = {
  slug: "namu",
  displayName: "조세현",
  bio: "AI개발린이",
  avatarUrl: "https://placehold.co/150x150/orange/white",
  theme: "color",
  items: [
    {
      id: "1",
      type: "link",
      title: "🐙 깃허브",
      url: "https://github.com/josh021800-spec",
    },
    {
      id: "2",
      type: "link",
      title: "✍ 블로그",
      // TODO: replace with the real blog address.
      url: "https://example.com",
    },
    {
      // A contact item, not a link: link URLs allow only http(s) (claude.md 5).
      id: "3",
      type: "contact",
      title: "📬 이메일",
      email: "josh021800@gmail.com",
    },
    { id: "4", type: "header", title: "클래스" },
    {
      id: "5",
      type: "link",
      title: "원데이 클래스 예약",
      url: "https://booking.naver.com/",
    },
    {
      id: "6",
      type: "contact",
      title: "contact@example.com",
      email: "contact@example.com",
    },
  ],
};

export type ClickableItem = PublicLinkItem | PublicContactItem;

export function isClickable(item: PublicItem): item is ClickableItem {
  return item.type !== "header";
}

export function clickTarget(item: ClickableItem): string {
  return item.type === "link" ? item.url : `mailto:${item.email}`;
}

// Lookups go through DUMMY_PROFILE until User/Link live in the database.
export function findProfileBySlug(slug: string): PublicProfile | null {
  return slug === DUMMY_PROFILE.slug ? DUMMY_PROFILE : null;
}

export function findClickableItem(linkId: string): ClickableItem | null {
  const item = DUMMY_PROFILE.items.find((i) => i.id === linkId);
  return item && isClickable(item) ? item : null;
}
