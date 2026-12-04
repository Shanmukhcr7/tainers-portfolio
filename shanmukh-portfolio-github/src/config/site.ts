export interface SocialLinkConfig {
  id: "email" | "linkedin" | "github" | "instagram" | "youtube";
  label: string;
  href: string;
  handle?: string;
}

export const siteConfig = {
  brand: {
    name: "SHANMUKH",
    fullName: "Shanmukh",
    philosophy: "Think like a Director.",
    tagline: "IMAGINE. CREATE. AUTOMATE.",
    role: "AI Creator. Filmmaker. Developer. Educator.",
    location: "India",
  },
  seo: {
    title: "SHANMUKH — AI Creator, Filmmaker, Developer & Educator",
    description:
      "Personal creative and technology portfolio of Shanmukh. Exploring artificial intelligence, AI filmmaking, visual effects, automation, and modern web engineering.",
    url: "https://shanmukh.vercel.app",
    keywords: [
      "Shanmukh",
      "AI Filmmaking",
      "AI Creator",
      "Generative AI",
      "AI VFX",
      "AI Agents",
      "Creative Technology",
      "Next.js Portfolio",
      "Shanmukh AI Film Makers",
      "KidLearners",
    ],
  },
  hero: {
    greeting: "Hi, I'm Shanmukh.",
    supporting: "AI Creator. Filmmaker. Developer. Educator.",
    description:
      "I explore the intersection of artificial intelligence, filmmaking, creative technology, and software development. I build digital experiences, experiment with emerging AI technologies, and help people transform ideas into reality.",
    tagline: "IMAGINE. CREATE. AUTOMATE.",
    primaryCta: { label: "Explore My Work", href: "/videos" },
    secondaryCta: { label: "About Me", href: "/about" },
  },
  closing: {
    heading: "Have an idea? Let's create something extraordinary.",
    subheading:
      "Open to creative collaborations, AI filmmaking projects, automation builds, and hands-on AI education workshops.",
    ctaLabel: "Let's Connect",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Photos", href: "/photos" },
    { label: "Videos", href: "/videos" },
    { label: "About", href: "/about" },
  ],
  /**
   * Configure your real contact and social URLs below.
   * Any entry with an empty `href` ("") is automatically hidden in the UI
   * so no broken or placeholder links are ever exposed.
   */
  socialLinks: [
    {
      id: "email",
      label: "Email",
      href: "", // e.g. "mailto:hello@yourdomain.com"
      handle: "",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "", // e.g. "https://www.linkedin.com/in/your-handle"
      handle: "",
    },
    {
      id: "github",
      label: "GitHub",
      href: "", // e.g. "https://github.com/your-handle"
      handle: "",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "", // e.g. "https://www.instagram.com/your-handle"
      handle: "",
    },
    {
      id: "youtube",
      label: "YouTube",
      href: "", // e.g. "https://www.youtube.com/@your-handle"
      handle: "",
    },
  ] satisfies SocialLinkConfig[],
} as const;

export function getActiveSocialLinks(): SocialLinkConfig[] {
  return siteConfig.socialLinks.filter((item) => item.href.trim().length > 0);
}
