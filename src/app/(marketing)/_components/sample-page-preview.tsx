import { SITE_NAME } from "@/lib/site";

// A static, decorative mock of a public page (prd.md 7-6) so visitors see the
// result before signing up. Rendered in the "color" theme to hint at themes.

const SAMPLE_ITEMS = [
  { kind: "link", label: "이번 주 신상품 보기" },
  { kind: "link", label: "인스타그램" },
  { kind: "link", label: "스마트스토어" },
  { kind: "header", label: "클래스" },
  { kind: "link", label: "원데이 클래스 예약" },
  { kind: "link", label: "hello@namu.shop" },
] as const;

export function SamplePagePreview() {
  return (
    <div
      data-theme="color"
      aria-hidden="true"
      className="mx-auto w-full max-w-[18rem] rounded-[2.25rem] border-8 border-fg/90 bg-bg px-5 pt-8 pb-6 text-fg shadow-2xl"
    >
      <div className="flex flex-col items-center text-center">
        <div className="grid size-16 place-items-center rounded-full bg-button-bg text-2xl">
          🌳
        </div>
        <p className="mt-3 font-bold">@namu.shop</p>
        <p className="mt-1 text-sm text-fg/80">손으로 만드는 원목 소품</p>
      </div>
      <ul className="mt-5 flex flex-col gap-2.5">
        {SAMPLE_ITEMS.map((item) =>
          item.kind === "header" ? (
            <li
              key={item.label}
              className="pt-1 text-center text-xs font-semibold text-fg/70"
            >
              — {item.label} —
            </li>
          ) : (
            <li
              key={item.label}
              className="rounded-xl bg-button-bg py-2.5 text-center text-sm font-medium text-button-fg shadow-sm"
            >
              {item.label}
            </li>
          ),
        )}
      </ul>
      <p className="mt-5 text-center text-[0.65rem] text-fg/60">
        Made with {SITE_NAME}
      </p>
    </div>
  );
}
