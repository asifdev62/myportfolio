export interface Project {
  /** URL segment used by /projects/[slug]. */
  slug: string;
  /** Year the project was last worked on, shown on cards and case studies. */
  year: string;
  /** What the author owned on the project. */
  role: string;
  name: string;
  /** Optional secondary (e.g. Bengali) name. */
  alternateName?: string;
  /** One-line summary shown on cards and detail headers. */
  tagline: string;
  /** Short paragraph used for meta descriptions. */
  summary: string;
  overview: string;
  /** The user need / problem the project addresses. */
  problem: string;
  /** Features that are supported by the project's code or README. */
  features: string[];
  /** Technologies that are supported by the project's code or README. */
  tech: string[];
  /** How the project was implemented, described from the actual code/README. */
  implementation: string;
  /** Notable technical decisions that are verifiable from the project. */
  decisions: string[];
  /** Verifiable numbers shown in the case study's impact section. */
  metrics?: { label: string; value: string }[];
  /** The problems that took the most engineering effort. */
  challenges?: string[];
  /** The next engineering step the project would take. */
  whatIdChange?: string;
  liveUrl: string;
  repoUrl: string;
  /** Set when the project's API/backend lives in a separate repository. */
  backendRepoUrl?: string;
  /** Only set when a real screenshot exists in /public. */
  image?: string;
  /** Intrinsic width of `image`, used to reserve the correct aspect ratio. */
  imageWidth?: number;
  /** Intrinsic height of `image`, used to reserve the correct aspect ratio. */
  imageHeight?: number;
  /**
   * Seeded demo accounts reviewers can use on the live deployment, shown as
   * a "Try the demo" panel in the case study. Leave unset when there are none.
   */
  demoAccounts?: { role: string; email: string; password: string }[];
}

export const projects: Project[] = [
  {
    slug: "krishihaat",
    year: "2026",
    role: "Solo developer — data model, API, auth, payments, deployment",
    name: "KrishiHaat",
    alternateName: "Farm-to-Home Harvest Pre-Order Platform",
    tagline:
      "A full-stack farm-to-home marketplace where farmers connect directly with consumers to pre-order harvest batches, track orders, and pay online.",
    summary:
      "A full-stack farm-to-home marketplace that connects farmers directly with consumers through harvest pre-orders, order tracking, role-based dashboards, and SSLCommerz payments.",
    overview:
      "KrishiHaat is a full-stack farm-to-home marketplace built with the Next.js App Router and a separate Express.js API. Consumers browse agricultural products, explore harvest batches, pre-order upcoming harvests, manage their orders, and pay through an integrated payment gateway. Farmers, operators, and administrators each get a dedicated dashboard: operators manage dynamic crops and harvest batches, orders move through the platform for tracking, and admins manage users and transactions. Better Auth handles role-based authentication for Buyers, Operators, and Admins, Mongoose models the data in MongoDB, and SSLCommerz Sandbox powers payments.",
    problem:
      "Farmers often depend on middlemen and informal channels to sell what they grow, while consumers have little visibility into where their produce comes from or when it will be harvested. KrishiHaat connects both sides directly: farmers list upcoming harvest batches, buyers pre-order them in advance, and role-based dashboards keep crop management, orders, payments, and platform administration in one place.",
    features: [
      "Role-based authentication for Buyers, Operators, and Admins",
      "Dynamic crop and harvest batch management",
      "Harvest pre-order and order tracking",
      "SSLCommerz Sandbox payment integration",
      "Separate dashboards for Buyers, Operators, and Admins",
      "User and transaction management",
      "Responsive and user-friendly interface",
      "Separate Express.js REST API backed by MongoDB",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Better Auth",
      "SSLCommerz",
      "Role-based Access Control",
    ],
    implementation:
      "Split across two repositories: a Next.js App Router frontend that holds the public product and harvest browsing routes, the Buyer, Operator, and Admin dashboards, and the payment flow, and an Express.js backend that owns the REST API, Mongoose models, and database operations. The frontend reads and writes crops, harvest batches, orders, and admin actions through the API and gates each dashboard with Better Auth role-based authentication. Buyers pre-order harvest batches and pay through SSLCommerz Sandbox, operators manage crops, batches, and orders from their dashboard, and admins manage users and transactions, with all records stored in MongoDB through Mongoose.",
    decisions: [
      "Kept the frontend and backend in separate repositories so the Next.js app and the Express API can be developed and deployed independently.",
      "Used role-based authentication with Better Auth so Buyer, Operator, and Admin dashboards are gated by role rather than by being signed in alone.",
      "Modelled crops, harvest batches, orders, users, and transactions with Mongoose so pre-orders and payments stay tied to the harvest batch being sold.",
      "Integrated SSLCommerz Sandbox so the payment flow could be built and tested end to end before moving to live credentials.",
    ],
    metrics: [
      { label: "Role-based dashboards", value: "3" },
      { label: "Repositories", value: "2" },
      { label: "Payments", value: "SSLCommerz" },
      { label: "Database", value: "MongoDB" },
    ],
    challenges: [
      "Wiring the SSLCommerz Sandbox flow into pre-orders so a payment is tied to the right order and harvest batch.",
      "Gating three dashboards by role on both the Next.js frontend and the Express API, so a signed-in user can never reach another role's data.",
      "Keeping crop availability and harvest batch quantities consistent as buyers pre-order and operators update batches.",
    ],
    whatIdChange:
      "Add automated tests around role checks and payment verification, then run lint, typecheck, and build in CI on every pull request.",
    liveUrl: "https://krishihaat-client-five.vercel.app",
    repoUrl: "https://github.com/asifdev62/Krishihaat-Client",
    backendRepoUrl: "https://github.com/asifdev62/Krishihaat-Server",
    image: "/krishihaat.png",
    imageWidth: 1877,
    imageHeight: 882,
  },
  {
    slug: "hireloop",
    year: "2026",
    role: "Solo developer — data model, API, auth, payments, deployment",
    name: "HireLoop",
    alternateName: "Online Job Search Platform",
    tagline:
      "A full-stack job search platform where seekers find and apply for jobs, recruiters publish listings and review applicants, and admins run the platform.",
    summary:
      "A full-stack online job search platform that connects job seekers and recruiters with role-based dashboards, job applications, company profiles, and Stripe-powered premium subscriptions.",
    overview:
      "HireLoop is a full-stack job search platform built with the Next.js App Router and a separate Express.js API. Job seekers browse job listings, search and filter them, open job details, apply for positions, track application status, and manage their profile. Recruiters create a company profile, publish and edit job listings, and review the applicants who applied. Administrators manage users, roles, and job listings from a dedicated dashboard. Better Auth handles email and password authentication and sessions, role-based access control gates each dashboard, Stripe powers premium subscriptions, and MongoDB stores users, companies, jobs, applications, and payment records.",
    problem:
      "Job hunting and hiring are usually scattered across listings, inboxes, and spreadsheets, which makes applications easy to lose track of and harder for recruiters to review fairly. HireLoop puts job discovery, applications, company profiles, and recruiter review in one place, with role-based dashboards so seekers, recruiters, and admins each see only the work that belongs to them.",
    features: [
      "Browse available job opportunities",
      "Search and filter jobs",
      "Individual job detail pages",
      "Apply for jobs online",
      "Track submitted application status",
      "Personal profile management for job seekers",
      "Premium subscription features",
      "Company profiles for recruiters",
      "Create, edit, and delete job listings",
      "View and manage applicants for posted jobs",
      "Role-based dashboards for job seekers, recruiters, and admins",
      "Admin tools to manage users, roles, and job listings",
      "Better Auth email and password authentication",
      "Protected dashboard routes with server-side authorization",
      "Stripe payment processing for premium subscriptions",
      "Separate Express.js REST API backed by MongoDB",
      "Responsive layout for mobile, tablet, and desktop",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "REST API",
      "Role-based Access Control",
      "Zod",
    ],
    implementation:
      "Split across two repositories: a Next.js App Router frontend that holds the public job browsing routes, the job-seeker, recruiter, and admin dashboards, and the authentication and payment integration, and an Express.js backend that owns the API and database operations. The frontend reads and writes jobs, companies, applications, and admin actions through the REST API, verifies the session before a dashboard route renders, and starts Stripe checkout flows for premium plans. Better Auth manages sign-in and sessions, role-based access control decides which dashboard a user can reach, Express validates incoming payloads with Zod and stores records in MongoDB, and Stripe handles payments without card details ever reaching the application database.",
    decisions: [
      "Kept the frontend and backend in separate repositories so the Next.js app and the Express API can be developed and deployed independently.",
      "Used role-based access control with server-side authorization so job-seeker, recruiter, and admin dashboards are gated by role rather than by being signed in alone.",
      "Modelled users, companies, jobs, applications, and subscription records as separate MongoDB collections so the same data powers job discovery, applications, recruiter review, and admin management.",
      "Used Stripe Checkout for premium subscriptions so payment processing is delegated to Stripe and sensitive card information never touches the application database.",
      "Validated API payloads with Zod on the Express server so malformed requests are rejected before they reach MongoDB.",
    ],
    liveUrl: "https://hireloop-ten-cyan.vercel.app/",
    repoUrl: "https://github.com/asifdev62/HireLoop",
    backendRepoUrl: "https://github.com/asifdev62/Hireloop-Server",
    metrics: [
      { label: "Role-based dashboards", value: "3" },
      { label: "MongoDB collections", value: "5" },
      { label: "Repositories", value: "2" },
      { label: "Payments", value: "Stripe" },
    ],
    challenges: [
      "Gating three dashboards by role on both the client and the Express API, so a signed-in user can never reach another role's data.",
      "Keeping subscription state and card details out of the application database by delegating checkout to Stripe.",
      "Validating every API payload before it reaches MongoDB, so malformed requests fail at the boundary.",
    ],
    whatIdChange:
      "Add automated tests around the role checks and subscription transitions, then run lint, typecheck, and build in CI on every pull request.",
    image: "/hireloop.png",
    imageWidth: 1879,
    imageHeight: 870,
  },
  {
    slug: "mentorlagbe",
    year: "2026",
    role: "Solo developer — data model, API, auth, plans, deployment",
    name: "MentorLagbe",
    alternateName: "Online Tuition Management Platform",
    tagline:
      "A full-stack tuition platform where students find and apply for tuitions, tutors manage applications, and admins run the platform.",
    summary:
      "A full-stack online tuition management platform that connects students, tutors, and guardians with role-based dashboards, applications, bookmarks, and admin controls.",
    overview:
      "MentorLagbe is a full-stack online tuition management platform built with the Next.js App Router and a separate Express.js API. Students browse approved tuition listings, search and filter them by class, subject, location, and tuition type, open tuition details, submit applications, track their status, and bookmark the listings they want to keep. Tutors explore the same opportunities and manage the applications they send, while administrators manage users, roles, and tuition listings. Better Auth handles authentication and sessions, role-based access control gates each dashboard, and MongoDB stores users, tuitions, applications, bookmarks, and payment records.",
    problem:
      "Tuition search still runs through scattered posts, phone calls, and informal contacts, which makes listings hard to compare and applications easy to lose track of. MentorLagbe puts approved listings, applications, bookmarks, and role-specific dashboards in one place so students, tutors, and admins each see only the work that belongs to them.",
    features: [
      "Browse approved tuition listings",
      "Search and filter tuitions by class, subject, location, and tuition type",
      "Individual tuition detail pages",
      "Apply for available tuition opportunities",
      "Track submitted application status",
      "Bookmark favourite tuitions, with five on the free plan and unlimited on Student Pro",
      "Role-based dashboards for students, tutors, and admins",
      "Admin tools to manage users, roles, and tuition listings",
      "Profile management for students and tutors",
      "Better Auth email and password authentication",
      "Protected dashboard routes with server-side session verification",
      "Admin API secret for protected internal API requests",
      "Separate Express.js REST API backed by MongoDB",
      "Responsive layout for mobile, tablet, and desktop",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "REST API",
      "Role-based Access Control",
    ],
    implementation:
      "Split across two repositories: a Next.js App Router frontend that holds the public browse-tuitions routes, the student, tutor, and admin dashboards, and the authentication integration, and an Express.js backend that owns the API and database operations. The frontend reads and writes listings, applications, bookmarks, and admin actions through the REST API, signs protected internal requests with an admin API secret kept on the server, and verifies the session before a dashboard route renders. Better Auth manages email and password sign-in and sessions, role-based access control decides which dashboard a user can reach, and MongoDB holds the user, tuition, application, bookmark, and payment collections.",
    decisions: [
      "Kept the frontend and backend in separate repositories so the Next.js app and the Express API can be developed and deployed independently.",
      "Used role-based access control with server-side session verification so student, tutor, and admin dashboards are gated by role rather than by being signed in alone.",
      "Modelled tuitions, applications, bookmarks, and payments as separate MongoDB collections so the same listing data powers browsing, applications, and admin management.",
      "Tied bookmark limits to the plan — five on the free tier, unlimited on Student Pro — so the free experience stays useful without being unlimited.",
    ],
    liveUrl: "https://mentor-lagbe-rouge.vercel.app/",
    repoUrl: "https://github.com/asifdev62/MentorLagbe",
    backendRepoUrl: "https://github.com/asifdev62/MentorLagbe-Server",
    metrics: [
      { label: "Role-based dashboards", value: "3" },
      { label: "MongoDB collections", value: "5" },
      { label: "Repositories", value: "2" },
      { label: "Plans", value: "Free + Pro" },
    ],
    challenges: [
      "Verifying the session before every dashboard route renders, with role checks repeated on the Express API rather than trusted from the client.",
      "Tying bookmark limits to the active plan so the free experience stays useful without becoming unlimited.",
      "Protecting internal API requests with a server-only secret that never reaches the browser.",
    ],
    whatIdChange:
      "Cover the bookmark limits and role access with automated tests, and add a CI pipeline before the next feature lands.",
    image: "/mentorlagbe.png",
    imageWidth: 1890,
    imageHeight: 858,
  },
  {
    slug: "booknook",
    year: "2026",
    role: "Solo developer — frontend, JWT auth, route protection",
    name: "BookNook",
    alternateName: "Book Management Platform",
    tagline:
      "A full-stack book platform to discover books by category, explore details, and protect member routes with JWT authentication.",
    summary:
      "A full-stack book management platform for discovering books, browsing organised categories, and reading book details, with JWT-protected routes.",
    overview:
      "BookNook is a full-stack book management platform built with the Next.js App Router. Readers can browse a collection of books, explore them by category, and open individual book pages for more detail. The app pairs a Next.js frontend with a separate Express.js API, uses JWT-based authentication, and relies on Next.js Proxy for request-level route protection.",
    problem:
      "Book discovery usually means jumping between storefronts and scattered reading lists, with little structure around categories. BookNook gives readers one organised place to browse books by category and open the details they need, while keeping member-only areas behind authentication.",
    features: [
      "Browse a collection of books from the homepage",
      "Category-based browsing for organised discovery",
      "Individual book detail pages",
      "JWT-based authentication for protected resources",
      "Next.js Proxy checks before protected routes load",
      "MongoDB-backed book data",
      "Separate Express.js backend API",
      "Reusable component structure",
      "Responsive layout for mobile, tablet, and desktop",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Authentication",
      "Next.js Proxy",
    ],
    implementation:
      "Split across two repositories: a Next.js App Router frontend and an Express.js backend. The frontend renders the home, category, book-listing, and book-detail views and reads data through the backend's REST API. JWT-based authentication issues tokens for signed-in users, Next.js Proxy performs request-level checks on protected routes, and MongoDB stores the application data.",
    decisions: [
      "Kept the frontend and backend in separate repositories so the Next.js UI and the Express API can be developed and deployed independently.",
      "Used JWT-based authentication with Next.js Proxy for request-level route checks, while keeping the backend responsible for validating tokens on protected endpoints.",
      "Organised browsing around categories so readers can move from a broad shelf to an individual book quickly.",
    ],
    liveUrl: "https://book-nook-ivory.vercel.app/",
    repoUrl: "https://github.com/asifdev62/BookNook",
    backendRepoUrl: "https://github.com/asifdev62/BookNook-Server",
    image: "/booknook.png",
    imageWidth: 1899,
    imageHeight: 868,
  },
  {
    slug: "wanderlust",
    year: "2026",
    role: "Solo developer — frontend, auth, token verification",
    name: "Wanderlust",
    alternateName: "Travel & Destination Booking Platform",
    tagline:
      "A full-stack travel platform to explore destinations, add new places, and manage bookings, with member routes secured by JWT and Next.js Proxy.",
    summary:
      "A full-stack travel and destination booking platform for exploring destinations, adding new places, and managing travel bookings behind JWT-protected routes.",
    overview:
      "Wanderlust is a full-stack travel web application that helps users discover destinations and manage travel bookings. Visitors can browse destinations from different countries, open detail pages with prices, durations, and descriptions, explore destinations by category such as beaches, mountains, cities, adventure, and culture, add new destinations, and submit bookings through an authenticated account. Better Auth issues the JWTs, Next.js Proxy guards the member routes, and the Express API verifies each token before serving protected data.",
    problem:
      "Trip research and booking details are usually spread across several sites and notes, which makes destinations hard to compare and bookings easy to lose track of. Wanderlust brings discovery and booking into a single interface, with categories for narrowing the options and an account layer that keeps booking information together.",
    features: [
      "Explore travel destinations from different countries",
      "Destination detail pages with descriptions, prices, and durations",
      "Category-based browsing for beaches, mountains, cities, adventure, and culture",
      "Add new destinations to the platform",
      "Submit travel bookings for a selected destination",
      "Sign in and sign up with Better Auth (email and password)",
      "JWT-based authentication for protected resources",
      "Next.js Proxy checks before protected routes load",
      "Bearer tokens verified against Better Auth's JWKS on protected API endpoints",
      "Booking management with access to travel booking information",
      "REST API integration with a separate Express.js backend",
      "Destination and booking data stored in MongoDB",
      "Responsive layout for mobile, tablet, and desktop",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT Authentication",
      "Next.js Proxy",
      "REST API",
    ],
    implementation:
      "Split across two repositories: a Next.js App Router frontend and an Express.js backend. The frontend renders the home, destination listing, destination detail, add-destination, booking, and authentication views, and reads and writes data through the REST API exposed by the Express server. Better Auth signs users in and issues JWT access tokens, the frontend attaches them as Bearer headers on mutations and server-side fetches, Next.js Proxy checks the session before protected routes load, and the Express API verifies every token against Better Auth's JWKS with jose before touching MongoDB. Destinations and booking records are stored in MongoDB.",
    decisions: [
      "Separated the frontend and backend into their own repositories so the Next.js UI and the Express API can be developed and deployed independently.",
      "Used JWT-based authentication with Next.js Proxy for request-level route checks, while keeping the backend responsible for validating tokens on protected endpoints.",
      "Verified Bearer tokens against Better Auth's remote JWKS instead of sharing a secret, so signing keys can rotate without redeploying the API.",
      "Modelled destinations with country, category, price, duration, departure date, and image fields so the same records power the listing, detail, and booking views.",
    ],
    liveUrl: "https://wanderlust-gamma-pink.vercel.app/",
    repoUrl: "https://github.com/asifdev62/Wanderlust",
    backendRepoUrl: "https://github.com/asifdev62/wanderlust-server",
    image: "/wanderlust.png",
    imageWidth: 1891,
    imageHeight: 827,
  },
];

/**
 * The full-stack projects that pair a Next.js frontend with a separate
 * backend repository, in display order.
 */
export const fullStackProjectSlugs = [
  "krishihaat",
  "hireloop",
  "mentorlagbe",
  "booknook",
  "wanderlust",
] as const;

export const fullStackProjects: Project[] = fullStackProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => project !== undefined);

/** The two flagship builds featured on the homepage. */
export const latestProjectSlugs = ["krishihaat", "hireloop"] as const;

export const latestProjects: Project[] = latestProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => project !== undefined);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Other projects, used by the "Related projects" section (two keeps the grid even). */
export function getRelatedProjects(slug: string, limit = 2): Project[] {
  return projects.filter((project) => project.slug !== slug).slice(0, limit);
}