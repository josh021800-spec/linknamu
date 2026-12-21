import { SITE_NAME } from "@/lib/site";
import type { PublicItem, PublicProfile } from "@/lib/public-profile";

const BUTTON_CLASS =
  "block w-full rounded-xl border border-fg/10 bg-button-bg px-4 py-3.5 text-center font-medium text-button-fg transition hover:brightness-95 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none";

export function PublicProfileView({ profile }: { profile: PublicProfile }) {
  return (
    <div
      data-theme={profile.theme}
      className="min-h-dvh bg-bg px-5 pt-12 pb-8 text-fg"
    >
      <main className="mx-auto flex w-full max-w-md flex-col items-center">
        <Avatar profile={profile} />
        <h1 className="mt-4 text-xl font-bold break-keep">
          {profile.displayName}
        </h1>
        <p className="mt-0.5 text-sm text-fg/60">@{profile.slug}</p>
        {profile.bio && (
          <p className="mt-2 text-center break-keep text-fg/80">
            {profile.bio}
          </p>
        )}
        <ul className="mt-8 flex w-full flex-col gap-3">
          {profile.items.map((item) => (
            <li key={item.id}>
              <Item item={item} />
            </li>
          ))}
        </ul>
      </main>
      <footer className="mt-12 text-center text-xs text-fg/50">
        Made with {SITE_NAME}
      </footer>
    </div>
  );
}

function Avatar({ profile }: { profile: PublicProfile }) {
  if (profile.avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- avatars come from the CDN already resized (claude.md 6-4)
      <img
        src={profile.avatarUrl}
        alt=""
        width={96}
        height={96}
        className="size-24 rounded-full object-cover"
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className="grid size-24 place-items-center rounded-full border border-fg/10 bg-button-bg text-3xl font-bold text-button-fg"
    >
      {profile.displayName.charAt(0)}
    </div>
  );
}

function Item({ item }: { item: PublicItem }) {
  switch (item.type) {
    case "header":
      return (
        <h2 className="pt-3 text-center text-sm font-medium text-fg/60">
          — {item.title} —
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
