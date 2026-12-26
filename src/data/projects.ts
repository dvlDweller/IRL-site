export type ProjectLink = {
  label: string;
  href: string;
  note?: string;
};

export type CompletedProject = {
  slug: string;
  name: string;
  status: "completed";
  featured: boolean;
  lead: boolean;
  role: string;
  tagline: string;
  summary: string;
  scopeHeading: string;
  scope: readonly string[];
  stack: readonly string[];
  links: readonly ProjectLink[];
};

export type PlannedProject = {
  slug: string;
  name: string;
  status: "planned";
  featured: false;
};

export const completedProjects: readonly CompletedProject[] = [
  {
    slug: "craigslist-upgrade",
    name: "Craigslist Upgrade",
    status: "completed",
    featured: true,
    lead: true,
    role: "Backend Developer",
    tagline:
      "Classifieds marketplace backend with public listings, seller publishing, and multi-image management.",
    summary:
      "The API behind a classifieds marketplace: public categories and listings, seller-owned listing lifecycles, and multi-image uploads. Built with Laravel 13 and Laravel Sanctum for cookie-based SPA authentication. The Next.js 16 / React 19 frontend is maintained separately by a project partner.",
    scopeHeading: "Backend scope",
    scope: [
      "Public /api/v1 categories and listings API with filtering, sorting, and pagination.",
      "Seller listing CRUD with a controlled lifecycle: draft → active → sold.",
      "Image management for up to 8 images per listing (5 MB each; JPEG, PNG, WebP), including primary image selection and reordering.",
      "Cookie-based SPA authentication with Laravel Sanctum, plus rate limiting on registration and login.",
      "Backend tests written with PHPUnit 12.",
    ],
    stack: ["Laravel 13", "PHP 8.5", "Sanctum", "SQLite", "PHPUnit 12"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/dvlDweller/craigslist-upgrade",
      },
    ],
  },
  {
    slug: "bomb-pass-api",
    name: "Bomb Pass API",
    status: "completed",
    featured: true,
    lead: false,
    role: "Backend Developer",
    tagline:
      "Documented REST API with JWT authentication, an OpenAPI contract, and live Swagger UI.",
    summary:
      "A REST API built with Express 5, PostgreSQL, and Sequelize. Authentication uses JWT, and the contract is published as an OpenAPI 3.0.3 document with a live Swagger UI.",
    scopeHeading: "Backend scope",
    scope: [
      "JWT-protected REST endpoints.",
      "OpenAPI 3.0.3 specification covering 26 documented operations, published through Swagger UI.",
      "PostgreSQL data layer modeled and queried through Sequelize.",
      "API tests written with Jest and Supertest.",
    ],
    stack: ["Express 5", "PostgreSQL", "Sequelize", "JWT", "OpenAPI 3.0.3", "Jest", "Supertest"],
    links: [
      {
        label: "Swagger docs",
        href: "https://bomb-pass-api-dvldweller-d9be.onrender.com/api/v1/docs/",
        note: "Live API documentation. Hosted on Render’s free tier — first load may take a moment.",
      },
      {
        label: "Repository",
        href: "https://github.com/dvlDweller/Bomb-Pass-api",
      },
    ],
  },
];

/**
 * Planned work is kept separate so it never appears in the featured list of
 * completed projects until there is verified, public evidence to show.
 */
export const plannedProjects: readonly PlannedProject[] = [
  {
    slug: "ax1-verdict-agent",
    name: "AX1 Verdict Agent",
    status: "planned",
    featured: false,
  },
];

export const featuredProjects: readonly CompletedProject[] = completedProjects
  .filter((project) => project.status === "completed" && project.featured)
  .sort((a, b) => Number(b.lead) - Number(a.lead));
