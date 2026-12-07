// ─── Single source of truth for identity, navigation and outbound links ───────

export const SITE_CONFIG = {
  name: "Bowoto Jeremiah Temitope",
  shortName: "JERRY.DEV",
  role: "Backend Engineer",
  tagline: "Building secure, scalable and reliable backend systems",
  location: "Lagos, Nigeria",
  email: "bowoto47@gmail.com",
  phone: "+2347042642921",
  githubHandle: "jerrysHacktive",
  githubUrl: "https://github.com/jerrysHacktive",
  availability: "Available — immediate start",
  description:
    "Backend engineer focused on building secure, scalable and efficient server-side applications using Node.js, Express.js, TypeScript and databases. Experienced in developing REST APIs, implementing authentication and managing data to power reliable web applications.",
} as const;

export const NAV_LINKS = [
  { id: "/", name: "Home", href: "/" },
  { id: "/about", name: "About", href: "/about" },
  { id: "/projects", name: "Projects", href: "/projects" },
  { id: "/experience", name: "Experience", href: "/experience" },
  { id: "/tech-stack", name: "Tech Stack", href: "/tech-stack" },
  { id: "/lab", name: "Lab", href: "/lab" },
  { id: "/contact", name: "Contact", href: "/contact" },
] as const;

// NOTE: No LinkedIn profile on the CV, so it was dropped rather than left pointing
// at someone else's account. Add it back here and every page picks it up.
export const SOCIAL_LINKS = [
  { id: "github", name: "GitHub", href: SITE_CONFIG.githubUrl },
  { id: "email", name: "Email", href: `mailto:${SITE_CONFIG.email}` },
] as const;
