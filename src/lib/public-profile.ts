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
  displayName: "나무 공방",
  bio: "손으로 만드는 원목 소품과 클래스",
  avatarUrl: null,
  theme: "light",
  items: [
    {
      id: "1",
      type: "link",
      title: "최신 유튜브 영상",
      url: "https://www.youtube.com/",
    },
    {
      id: "2",
      type: "link",
      title: "인스타그램",
      url: "https://www.instagram.com/",
    },
    {
      id: "3",
      type: "link",
      title: "스마트스토어",
      url: "https://smartstore.naver.com/",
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
