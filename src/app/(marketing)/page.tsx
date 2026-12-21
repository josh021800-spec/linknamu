import type { Metadata } from "next";
import { PublicProfileView } from "@/components/public/public-profile-view";
import { DUMMY_PROFILE } from "@/lib/public-profile";

export const metadata: Metadata = {
  title: DUMMY_PROFILE.displayName,
  description: DUMMY_PROFILE.bio ?? undefined,
};

export default function MainPage() {
  return <PublicProfileView profile={DUMMY_PROFILE} />;
}
