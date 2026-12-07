// ─── Career history ───────────────────────────────────────────────────────────
// NOTE: The old build kept three different versions of this history — the résumé
// card, the home timeline and the experience page each hardcoded their own, and
// they contradicted each other on both dates and job titles. This file is now the
// only copy; every page reads from it.
//
// The SHANKS Africa role is split into one entry per product (ShanksTix and
// ShanksLink) — they were separate codebases with separate scopes, and folding
// them into one card lost most of the detail.

export const EXPERIENCES = [
 {
    id: "shanks-africa-shankstix",
    role: "Backend Engineer",
    company: "SHANKS Africa · Lagos, Nigeria",
    period: "Oct 2025 — Present",
    isCurrent: true,
    project: "ShanksTix — Enterprise Event Management & Ticketing Platform",
    summary:
      "Co-architected and developed the backend for an event management and ticketing platform serving 100+ active users, building core services for authentication, event management, payments, notifications and infrastructure.",
    highlights: [
      "Built authentication with email, phone, Google OAuth 2.0, magic links, JWT, refresh token rotation and 2FA.",
      "Implemented RBAC for four user roles: Organizer, Attendee, Admin and Gate Staff.",
      "Developed event discovery APIs with advanced filtering, PostgreSQL indexing and Redis caching.",
      "Built organizer services for event creation, ticket management and user profiles.",
      "Integrated Korapay NIN verification and Paystack bank account resolution for secure organizer withdrawals.",
      "Integrated Paystack payments and built campaign notifications across SMS, WhatsApp and email.",
      "Implemented asynchronous email processing with pg-boss and Nodemailer.",
      "Optimized critical API routes to under 200ms using Redis caching and PostgreSQL indexing.",
      "Configured PM2 load balancing across four processes and containerized deployments with Docker.",
      "Implemented Winston logging and improved analytics query performance by 40%."
    ],
    tags: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "Docker",
      "PM2",
      "Paystack",
      "Passport.js"
    ],
  },

  {
    id: "shanks-africa-shankslink",
    role: "Backend Engineer",
    company: "SHANKS Africa · Lagos, Nigeria",
    period: "Oct 2025 — Present",
    isCurrent: true,
    project: "ShanksLink — Internal Communication & Team Chat Platform",
    summary:
      "Designed and built the backend for an internal communication platform, covering real-time messaging, staff management, notifications and role-based access using a layered architecture.",
    highlights: [
      "Implemented JWT authentication with refresh token rotation, reuse detection and session revocation.",
      "Enforced Staff/Admin RBAC with centralized Zod validation and global error handling.",
      "Built real-time direct and group messaging with Socket.IO, including message pagination, mentions and online presence.",
      "Implemented secure conversation-room authorization and multi-device presence tracking.",
      "Developed group management, department-based membership synchronization and staff directory APIs.",
      "Integrated Cloudflare R2 with presigned URLs for image, video, document and voice-note uploads.",
      "Built admin announcements, staff acknowledgements and real-time in-app notifications.",
      "Implemented secure staff invitations with expiring SHA-256 hashed tokens and transactional email delivery.",
      "Documented APIs with Swagger/OpenAPI and maintained Postman tests for REST and Socket.IO events."
    ],
    tags: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Socket.IO",
      "Cloudflare R2",
      "Zod",
      "Swagger/OpenAPI"
    ],
  },

  {
    id: "side-quest-intern",
    role: "Backend Developer Intern",
    company: "Side Quest · New York City, USA (Remote)",
    period: "Jun 2025 — Aug 2025",
    isCurrent: false,
    summary:
      "Developed backend services, automation tools and API integrations for data extraction, location-based services and AI-powered applications.",
    highlights: [
      "Standardized GraphQL CRUD mutations, improving developer productivity by 30%.",
      "Built a Puppeteer scraping solution processing 5,000+ UNESCO World Heritage sites daily with 98% accuracy.",
      "Developed an AI-powered quest generator using LocationIQ Maps API and Gemini Flash 1.5, reducing creation time from two hours to five minutes.",
      "Improved application reliability through error handling and data validation, reducing production bugs by 35%.",
      "Collaborated on API integration and maintained Postman documentation and test collections."
    ],
    tags: [
      "JavaScript",
      "Node.js",
      "Express.js",
      "GraphQL",
      "Puppeteer",
      "Gemini Flash 1.5",
      "LocationIQ API",
      "Linux"
    ],
  },

  {
    id: "ringnetwork-intern",
    role: "Backend Developer Intern",
    company: "RingNetwork LLC · Accra, Ghana (Remote)",
    period: "Jan 2025 — Mar 2025",
    isCurrent: false,
    summary:
      "Developed backend services for an enterprise project management system using TypeScript, Node.js and PostgreSQL.",
    highlights: [
      "Built backend services supporting over 50 active users.",
      "Implemented cookie-based authentication and RBAC for four user roles.",
      "Developed RESTful CRUD APIs with Zod validation and centralized error handling.",
      "Designed a multi-tenant PostgreSQL database with row-level security and data isolation.",
      "Optimized database queries and indexing, improving performance by 25%.",
      "Collaborated with the team through Agile ceremonies and code reviews."
    ],
    tags: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "pgAdmin",
      "Zod"
    ],
  },
  
  {
    id: "curve-africa-trainee",
    role: "Backend Developer Trainee",
    company: "The Curve Africa by Kora · Lagos, Nigeria",
    period: "Sep 2023 — Apr 2024",
    isCurrent: false,
    summary:
      "Gained practical experience building backend applications and REST APIs with JavaScript, Node.js and Express.js.",
    highlights: [
      "Developed backend applications and RESTful APIs using Node.js and Express.js.",
      "Built CRUD operations and managed application data with MongoDB.",
      "Implemented JWT authentication and reusable middleware.",
      "Collaborated with developers using Agile practices and peer code reviews."
    ],
    tags: [
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "REST APIs"
    ],
  },
] as const;

export const EDUCATION = [
  {
    id: "arestechub-certificate",
    qualification: "Frontend Web Development Certificate",
    institution: "Arestechub, Lagos",
    period: "Sep 2025",
  },
  {
    id: "lasu",
    qualification: "B.Sc. Microbiology",
    institution: "Lagos State University",
    period: "Jun 2023",
  },
] as const;

export const ADDITIONAL_INFO = [
  { id: "languages", label: "Languages", value: "English (Fluent) · Yoruba (Native)" },
  { id: "availability", label: "Availability", value: "Immediate start" },
  { id: "authorization", label: "Work authorization", value: "Nigerian citizen" },
  { id: "relocation", label: "Relocation", value: "Open to discussion" },
  { id: "references", label: "References", value: "Available on request" },
] as const;

export const IMPACT_STATS = [
  {
    id: "platforms",
    label: "Delivery",
    value: "2",
    detail: "Production platforms shipped at SHANKS Africa — ShanksTix and ShanksLink.",
  },
  {
    id: "users",
    label: "Reach",
    value: "100+",
    detail: "Active users on the live ticketing ecosystem whose frontend I co-architected.",
  },
  {
    id: "modules",
    label: "Dashboard",
    value: "7",
    detail: "Admin modules built end to end, from Overview and Finance to Events moderation.",
  },
] as const;
