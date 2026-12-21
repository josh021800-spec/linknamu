import { describe, expect, it } from "vitest";
import { usernameSchema } from "@/lib/validators/username";

describe("usernameSchema", () => {
  it.each(["abc", "my-shop", "user123", "a".repeat(30)])(
    "accepts %s",
    (input) => {
      expect(usernameSchema.safeParse(input).success).toBe(true);
    },
  );

  it("normalizes surrounding spaces and uppercase", () => {
    expect(usernameSchema.parse("  MyShop ")).toBe("myshop");
  });

  it.each([
    ["too short", "ab"],
    ["too long", "a".repeat(31)],
    ["underscore", "my_shop"],
    ["dot", "my.shop"],
    ["korean", "나무"],
    ["inner space", "my shop"],
    ["empty", ""],
  ])("rejects %s", (_label, input) => {
    expect(usernameSchema.safeParse(input).success).toBe(false);
  });

  it.each(["admin", "login", "api", "settings", "dashboard", "r", "ADMIN"])(
    "rejects reserved name %s",
    (input) => {
      expect(usernameSchema.safeParse(input).success).toBe(false);
    },
  );
});
