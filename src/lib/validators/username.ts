import { z } from "zod";

export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MAX_LENGTH = 30;

const USERNAME_CHARS = /^[a-z0-9-]+$/;

// prd.md FR-04 lists admin/login/api/settings "등". The rest are top-level
// routes in this app (or likely to be), which a slug at /{slug} would shadow.
export const RESERVED_USERNAMES: ReadonlySet<string> = new Set([
  "admin",
  "login",
  "logout",
  "signup",
  "api",
  "settings",
  "dashboard",
  "r",
  "auth",
  "help",
  "about",
  "terms",
  "privacy",
  "www",
]);

export const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(
    USERNAME_MIN_LENGTH,
    `사용자명은 ${USERNAME_MIN_LENGTH}자 이상이어야 해요.`,
  )
  .max(
    USERNAME_MAX_LENGTH,
    `사용자명은 ${USERNAME_MAX_LENGTH}자 이하여야 해요.`,
  )
  .regex(USERNAME_CHARS, "영문 소문자, 숫자, 하이픈(-)만 쓸 수 있어요.")
  .refine(
    (value) => !RESERVED_USERNAMES.has(value),
    "이미 예약된 이름이에요. 다른 이름을 골라 주세요.",
  );
