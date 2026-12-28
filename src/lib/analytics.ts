import { getDb } from "@/lib/db";

// prd.md FR-40: one document per click. No IP or user agent is stored.
type ClickEvent = {
  linkId: string;
  clickedAt: Date;
  referrerHost: string | null;
};

const CLICK_EVENTS = "click_events";

// prd.md FR-42. Link-preview fetchers (KakaoTalk, Slack, …) also count as bots.
const BOT_USER_AGENT =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|curl|wget/i;

export function isBot(userAgent: string | null): boolean {
  return !userAgent || BOT_USER_AGENT.test(userAgent);
}

export function referrerHost(referer: string | null): string | null {
  if (!referer) return null;
  try {
    return new URL(referer).hostname || null;
  } catch {
    return null;
  }
}

let indexReady: Promise<string> | undefined;

async function clickEvents() {
  const collection = (await getDb()).collection<ClickEvent>(CLICK_EVENTS);
  indexReady ??= collection.createIndex({ linkId: 1, clickedAt: -1 });
  await indexReady;
  return collection;
}

export async function recordClick(
  linkId: string,
  referrer: string | null,
): Promise<void> {
  await (
    await clickEvents()
  ).insertOne({
    linkId,
    clickedAt: new Date(),
    referrerHost: referrerHost(referrer),
  });
}

export async function getClickCounts(
  linkIds: readonly string[],
): Promise<Record<string, number>> {
  const rows = await (
    await clickEvents()
  )
    .aggregate<{ _id: string; count: number }>([
      { $match: { linkId: { $in: [...linkIds] } } },
      { $group: { _id: "$linkId", count: { $sum: 1 } } },
    ])
    .toArray();
  const counts: Record<string, number> = Object.fromEntries(
    linkIds.map((id) => [id, 0]),
  );
  for (const row of rows) counts[row._id] = row.count;
  return counts;
}
