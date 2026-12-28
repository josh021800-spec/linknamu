import { describe, expect, it } from "vitest";
import { isBot, referrerHost } from "@/lib/analytics";

describe("isBot", () => {
  it.each([
    "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "facebookexternalhit/1.1",
    "Mozilla/5.0 (compatible; Yeti/1.1; +https://naver.me/spd) crawler",
    "curl/8.5.0",
    "Mozilla/5.0 HeadlessChrome/120.0",
  ])("flags %s", (ua) => {
    expect(isBot(ua)).toBe(true);
  });

  it("flags a missing user agent", () => {
    expect(isBot(null)).toBe(true);
  });

  it.each([
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36",
  ])("lets a browser through: %s", (ua) => {
    expect(isBot(ua)).toBe(false);
  });
});

describe("referrerHost", () => {
  it("keeps only the host", () => {
    expect(referrerHost("https://www.instagram.com/p/abc?x=1")).toBe(
      "www.instagram.com",
    );
  });

  it.each([null, "", "not a url"])("returns null for %s", (input) => {
    expect(referrerHost(input)).toBeNull();
  });
});
