// ─── Technical competencies, rendered by the home and tech-stack pages ────────

export const STACK_GROUPS = [
  {
  id: "languages",
  index: "01",
  title: "Languages",
  description: "The core languages behind reliable server-side applications.",
  items: ["TypeScript", "JavaScript (ES6+)"],
},
  {
  id: "frameworks",
  index: "02",
  title: "Backend Technologies",
  description: "Building APIs, handling requests, and powering real-time communication.",
  items: [
    "Node.js",
    "Express.js",
    "RESTful APIs",
    "GraphQL",
    "Socket.IO (Real-time/WebSocket)",
  ],
},
  {
  id: "data",
  index: "03",
  title: "Databases & ORMs",
  description: "Designing, managing, and querying data efficiently and reliably.",
  items: [
    "PostgreSQL",
    "MongoDB",
    "Mongoose ODM",
    "Prisma ORM",
    "Prisma Studio",
  ],
},
 {
  id: "security-auth",
  index: "04",
  title: "Security & Authentication",
  description: "Protecting applications, securing user access, and safeguarding data.",
  items: [
    "JWT Authentication",
    "Refresh Token Rotation",
    "Passport.js",
    "Google OAuth 2.0",
    "Cookie-Based Sessions",
    "Role-Based Access Control (RBAC)",
    "Two-Factor Authentication (2FA)",
    "Rate Limiting",
    "Input Validation (Joi, Zod)",
    "Data Encryption",
    "OWASP Top 10",
  ],
},

 {
  id: "integrations-infrastructure",
  index: "05",
  title: "Integrations & Infrastructure",
  description: "Connecting applications to external services and building reliable backend infrastructure.",
  items: [
    "Redis (Caching & Sessions)",
    "pg-boss (Background Jobs)",
    "Docker & Docker Compose",
    "PM2 (Process Management)",
    "Cloudflare R2 (Object Storage)",
    "Paystack (Payments)",
    "Korapay (KYC & Identity Verification)",
    "Mocean API (SMS & WhatsApp)",
    "Nodemailer (Email Services)",
    "Gemini Flash 1.5",
    "LocationIQ Maps API",
  ],
},

  {
  id: "tooling-architecture",
  index: "06",
  title: "Testing, Architecture & DevOps",
  description: "Building, testing, monitoring, and deploying maintainable backend systems.",
  items: [
    "Postman",
    "Jest",
    "Swagger / OpenAPI",
    "Winston (Logging)",
    "Multer (File Uploads)",
    "Puppeteer",
    "Git & GitHub",
    "npm",
    "CI/CD",
    "Render",
    "Vercel",
    "MVC Architecture",
    "Modular Monolith",
    "Layered Architecture",
    "Real-Time Systems",
  ],
},
] as const;

export const ARCHITECTURE_PILLARS = [
  {
    id: "component-systems",
    title: "Component Systems",
    detail: "Build the button once, well — then every screen inherits the polish.",
  },
  {
    id: "every-state",
    title: "Every State Designed",
    detail: "Loading, empty, error and success are part of the feature, not an afterthought.",
  },
  {
    id: "performance",
    title: "Performance as UX",
    detail: "Lazy loading, code splitting and optimised images make the product feel instant.",
  },
] as const;

export const SYSTEM_LAYERS = [
  {
    id: "architecture",
    title: "Component Architecture & Design Systems",
    description:
      "Modular, component-based frontends where designs translate into reusable, consistent UI that the whole team can build on.",
    items: [
      "Component-Based Architecture",
      "Modular Architecture",
      "Reusable UI Systems",
      "Design Systems",
      "Figma-to-Code",
      "Clean Code",
    ],
    featured: true,
  },
  {
    id: "data",
    title: "State & Real-Time Data",
    description: "API-driven views with caching and live updates.",
    items: ["React Hooks / Context", "REST APIs (Axios)", "Socket.IO", "Client-side caching"],
    featured: false,
  },
  {
    id: "auth",
    title: "Authentication",
    description: "Secure flows with clear feedback at every step.",
    items: ["JWT", "OAuth 2.0", "Cookie-based sessions", "RBAC", "Form validation"],
    featured: false,
  },
  {
    id: "performance",
    title: "Performance & SEO",
    description: "Fast first paint, findable pages.",
    items: ["SEO", "Lazy loading", "Code splitting", "Image optimisation", "Web performance"],
    featured: false,
  },
] as const;

export const PHILOSOPHIES = [
  {
    id: "clean-code",
    title: "Clean Code",
    detail: "Maintainable structure and consistent naming, so the next change is easy.",
  },
  {
    id: "mobile-first",
    title: "Mobile First",
    detail: "Start from the smallest screen and scale up — never squeeze down.",
  },
  {
    id: "accessible",
    title: "Accessible by Default",
    detail: "Semantic markup, keyboard support and contrast built in from the start.",
  },
  {
    id: "production-ready",
    title: "Production Ready",
    detail: "Polished, cross-browser and tested before it ships — not after.",
  },
] as const;
