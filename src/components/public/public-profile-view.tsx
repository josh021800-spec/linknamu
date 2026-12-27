import { SITE_NAME } from "@/lib/site";
import type { PublicItem, PublicProfile } from "@/lib/public-profile";

// Glass card: a translucent button-bg over the page gradient, blurred so the
// backdrop glows through. Hover only lifts it slightly (no colour jumps).
const BUTTON_CLASS =
  "block w-full rounded-2xl border border-button-bg/70 bg-button-bg/50 px-5 py-4 text-center text-[15px] font-semibold tracking-tight text-button-fg shadow-[0_1px_2px_rgb(0_0_0/0.04),0_10px_30px_-14px_rgb(0_0_0/0.18)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-button-bg/70 hover:shadow-[0_1px_2px_rgb(0_0_0/0.04),0_16px_36px_-16px_rgb(0_0_0/0.22)] focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg focus-visible:outline-none active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export function PublicProfileView({ profile }: { profile: PublicProfile }) {
  return (
    <div
      data-theme={profile.theme}
      className="relative isolate min-h-dvh overflow-hidden bg-linear-to-b from-[color-mix(in_oklab,var(--button-bg)_70%,var(--bg))] to-bg px-6 pt-16 pb-10 text-fg sm:pt-24"
    >
      <Backdrop />
      <main className="mx-auto flex w-full max-w-sm flex-col items-center">
        <Avatar profile={profile} />
        <h1 className="mt-5 text-2xl font-bold tracking-tight break-keep">
          {profile.displayName}
        </h1>
        <p className="mt-1 text-sm text-fg/50">@{profile.slug}</p>
        {profile.bio && (
          <p className="mt-3 text-center text-[15px] leading-relaxed break-keep text-fg/75">
            {profile.bio}
          </p>
        )}
        <ul className="mt-10 flex w-full flex-col gap-3.5">
          {profile.items.map((item) => (
            <li key={item.id}>
              <Item item={item} />
            </li>
          ))}
        </ul>
      </main>
      <footer className="mt-14 text-center text-xs tracking-wide text-fg/40">
        Made with {SITE_NAME}
      </footer>
    </div>
  );
}

// Two soft accent glows behind the content so the glass cards have
// something to blur; purely decorative.
function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <div className="absolute -top-24 -left-20 size-72 rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute top-1/2 -right-24 size-80 rounded-full bg-accent/10 blur-3xl" />
    </div>
  );
}

const AVATAR_CLASS =
  "size-28 rounded-full ring-4 ring-button-bg/80 shadow-[0_12px_30px_-10px_rgb(0_0_0/0.3)]";

function Avatar({ profile }: { profile: PublicProfile }) {
  if (profile.avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- avatars come from the CDN already resized (claude.md 6-4)
      <img
        src={profile.avatarUrl}
        alt=""
        width={112}
        height={112}
        className={`${AVATAR_CLASS} object-cover`}
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`${AVATAR_CLASS} grid place-items-center bg-button-bg text-4xl font-bold text-button-fg`}
    >
      {profile.displayName.charAt(0)}
    </div>
  );
}

function Item({ item }: { item: PublicItem }) {
  switch (item.type) {
    case "header":
      return (
        <h2 className="pt-4 pb-0.5 text-center text-xs font-semibold tracking-[0.2em] text-fg/45">
          {item.title}
        </h2>
      );
    case "contact":
      return (
        <a href={`mailto:${item.email}`} className={BUTTON_CLASS}>
          {item.title}
        </a>
      );
    case "link":
      // TODO: point at /r/{id} once click tracking (FR-31) exists.
      return (
        <a href={item.url} rel="noopener noreferrer" className={BUTTON_CLASS}>
          {item.title}
        </a>
      );
  }
}
