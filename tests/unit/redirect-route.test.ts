import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const recordClick = vi.fn(() => Promise.resolve());

vi.mock("@/lib/analytics", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/analytics")>()),
  recordClick,
}));

// after() needs a live Next request scope; run the callback right away.
vi.mock("next/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/server")>()),
  after: (task: () => unknown) => {
    void task();
  },
}));

const { GET } = await import("@/app/r/[linkId]/route");

const BROWSER_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile Safari/604.1";

function hit(linkId: string, userAgent = BROWSER_UA) {
  const request = new NextRequest(`http://localhost/r/${linkId}`, {
    headers: { "user-agent": userAgent, referer: "https://t.co/xyz" },
  });
  return GET(request, { params: Promise.resolve({ linkId }) });
}

describe("GET /r/[linkId]", () => {
  beforeEach(() => recordClick.mockClear());

  it("redirects a link and records the click", async () => {
    const res = await hit("1");
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe(
      "https://github.com/josh021800-spec",
    );
    expect(recordClick).toHaveBeenCalledWith("1", "https://t.co/xyz");
  });

  it("redirects a contact to mailto", async () => {
    const res = await hit("3");
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe("mailto:josh021800@gmail.com");
  });

  it.each([
    ["unknown id", "does-not-exist"],
    ["header item", "4"],
  ])("returns 404 for %s", async (_label, linkId) => {
    const res = await hit(linkId);
    expect(res.status).toBe(404);
    expect(recordClick).not.toHaveBeenCalled();
  });

  it("redirects bots without counting them", async () => {
    const res = await hit("1", "Googlebot/2.1");
    expect(res.status).toBe(302);
    expect(recordClick).not.toHaveBeenCalled();
  });
});
