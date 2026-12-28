"use client";

import { useEffect, useState } from "react";
import type { ClickableItem, PublicItem } from "@/lib/public-profile";

type ClickCounts = Record<string, number>;

// Glass card: a translucent button-bg over the page gradient, blurred so the
// backdrop glows through. Hover only lifts it slightly (no colour jumps).
const BUTTON_CLASS =
  "relative block w-full rounded-2xl border border-button-bg/70 bg-button-bg/50 px-16 py-4 text-center text-[15px] font-semibold tracking-tight text-button-fg shadow-[0_1px_2px_rgb(0_0_0/0.04),0_10px_30px_-14px_rgb(0_0_0/0.18)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-button-bg/70 hover:shadow-[0_1px_2px_rgb(0_0_0/0.04),0_16px_36px_-16px_rgb(0_0_0/0.22)] focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg focus-visible:outline-none active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export function LinkList({
  slug,
  items,
}: {
  slug: string;
  items: PublicItem[];
}) {
  const counts = useClickCounts(slug);
  return (
    <ul className="mt-10 flex w-full flex-col gap-3.5">
      {items.map((item) => (
        <li key={item.id}>
          {item.type === "header" ? (
            <h2 className="pt-4 pb-0.5 text-center text-xs font-semibold tracking-[0.2em] text-fg/45">
              {item.title}
            </h2>
          ) : (
            <LinkCard item={item} count={counts[item.id] ?? 0} />
          )}
        </li>
      ))}
    </ul>
  );
}

function LinkCard({ item, count }: { item: ClickableItem; count: number }) {
  // Every click goes through /r/{id} so it is counted (prd.md FR-31).
  return (
    <a href={`/r/${item.id}`} className={BUTTON_CLASS}>
      {item.title}
      <span className="absolute top-1/2 right-5 -translate-y-1/2 text-xs font-medium text-button-fg/45 tabular-nums">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}

// Counts start at 0 and are filled in once the API answers. Refetched when
// the visitor comes back with the browser's back button (bfcache).
function useClickCounts(slug: string): ClickCounts {
  const [counts, setCounts] = useState<ClickCounts>({});

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch(
          `/api/clicks?slug=${encodeURIComponent(slug)}`,
          {
            cache: "no-store",
          },
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const body = (await res.json()) as { counts: ClickCounts };
        if (!cancelled) setCounts(body.counts);
      } catch (error) {
        // Counts are decorative; keep showing the last known values.
        console.error("click counts unavailable", error);
      }
    };
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) void load();
    };

    void load();
    window.addEventListener("pageshow", onPageShow);
    return () => {
      cancelled = true;
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [slug]);

  return counts;
}
