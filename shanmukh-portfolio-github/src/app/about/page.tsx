import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";
import { getProfileImage } from "@/lib/assets";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Shanmukh — AI creator, filmmaker, developer, and educator behind Shanmukh AI Film Makers and KidLearners.",
  openGraph: {
    title: "About Shanmukh | SHANMUKH",
    description:
      "Biography, technical interests, creative journey, and selected projects by Shanmukh.",
  },
};

export default function AboutPage() {
  const profileImage = getProfileImage();

  return <AboutView profileImage={profileImage} />;
}
