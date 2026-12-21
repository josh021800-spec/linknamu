import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_NAME } from "@/lib/site";
import "./globals.css";

const DESCRIPTION =
  "흩어진 채널과 연락처를 하나의 주소에 모으세요. 5분이면 내 링크 페이지가 열립니다.";

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — 링크 하나로 모든 채널을`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  openGraph: {
    title: SITE_NAME,
    description: DESCRIPTION,
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
