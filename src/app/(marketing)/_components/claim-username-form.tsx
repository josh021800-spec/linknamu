"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { SIGNUP_PATH, SITE_HOST } from "@/lib/site";
import { USERNAME_MAX_LENGTH, usernameSchema } from "@/lib/validators/username";

export function ClaimUsernameForm() {
  const router = useRouter();
  const inputId = useId();
  const errorId = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = usernameSchema.safeParse(value);
    if (!result.success) {
      setError(
        result.error.issues[0]?.message ?? "사용자명을 다시 확인해 주세요.",
      );
      return;
    }
    setError(null);
    router.push(`${SIGNUP_PATH}?username=${encodeURIComponent(result.data)}`);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-md">
      <label htmlFor={inputId} className="sr-only">
        사용하고 싶은 사용자명
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="flex min-w-0 flex-1 items-center rounded-xl border border-fg/15 bg-bg px-4 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30">
          <span className="shrink-0 text-fg/60 select-none">{SITE_HOST}/</span>
          <input
            id={inputId}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError(null);
            }}
            placeholder="yourname"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={USERNAME_MAX_LENGTH}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className="h-12 min-w-0 flex-1 bg-transparent outline-none placeholder:text-fg/35"
          />
        </div>
        <button
          type="submit"
          className="h-12 shrink-0 rounded-xl bg-accent px-5 font-semibold text-accent-fg transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          내 페이지 만들기
        </button>
      </div>
      <p id={errorId} role="alert" className="mt-2 min-h-5 text-sm text-danger">
        {error}
      </p>
    </form>
  );
}
