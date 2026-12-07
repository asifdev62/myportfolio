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
}

export const projects: Project[] = [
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
  {
    slug: "bazar-dor",
    year: "2026",
    role: "Solo developer — interface, data presentation",
    name: "Bazar Dor",
    alternateName: "বাজার দর",
    tagline:
      "A Bengali market-price app to explore everyday product prices and compare changes over time.",
    summary:
      "A Bengali market-price application for exploring essential product prices and comparing price changes over time.",
    overview:
      "Bazar Dor is a Bengali-language web application that helps users follow the prices of everyday essential products in Bangladesh. Visitors can browse products, explore them by category, open individual product pages, and read price history alongside clear increase and decrease indicators.",
    problem:
      "Prices of daily essentials shift frequently and are spread across markets and categories, which makes it hard for people to understand what is getting cheaper or more expensive. Bazar Dor addresses this with a single, Bengali-first interface for checking and comparing prices.",
    features: [
      "Modern homepage that introduces the current market prices",
      "Dedicated views for products whose prices have increased",
      "Dedicated views for products whose prices have decreased",
      "All-products listing to browse available essentials",
      "Category-based navigation such as rice, lentils, oil, vegetables, fish, meat, and eggs",
      "Individual product detail pages with price history",
      "Price comparison between the current and previous prices",
      "Market trend indicators using percentage changes and visual cues",
      "Responsive layout for mobile, tablet, and desktop",
      "Bengali-language interface",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "REST API",
      "React Icons",
    ],
    implementation:
      "Built with the Next.js App Router, the app fetches product and category data from a REST API and renders it across home, category, product-listing, and product-detail routes. Price values and historical prices from the API are transformed into increase/decrease indicators that drive the trend views and the percentage changes shown on cards and detail pages.",
    decisions: [
      "Kept price logic client-facing by deriving increase/decrease indicators from the API's current and historical prices instead of hardcoding price states.",
      "Organised browsing around categories so users can narrow a large catalogue to the goods they actually buy.",
      "Prioritised a Bengali-first interface to match the audience of the data.",
    ],
    liveUrl: "https://bazar-dor-psi-olive.vercel.app/",
    repoUrl: "https://github.com/asifdev62/bazar-dor.git",
    image: "/bazardor.png",
    imageWidth: 1920,
    imageHeight: 859,
  },
  {
    slug: "bangla-news-24",
    year: "2026",
    role: "Solo developer — interface, auth, data presentation",
    name: "Bangla News 24",
    tagline:
      "A Bengali news platform for browsing articles by category with authenticated user accounts.",
    summary:
      "A Bengali news web application for browsing news articles by category, with authentication and user profiles.",
    overview:
      "Bangla News 24 is a Bengali news platform built with the Next.js App Router. Readers can browse the latest news, open a most-read section, explore news by category, and read individual articles. Accounts are handled with Better Auth, giving users a profile they can manage.",
    problem:
      "Bengali readers need a fast, well-organised place to follow the news, with categories that make it easy to find relevant stories and an account layer for a personalised experience. Bangla News 24 addresses this with category browsing, dedicated article pages, and authenticated profiles.",
    features: [
      "Browse the latest Bangla news on the homepage",
      "Most-read / popular news section",
      "Category-based news browsing",
      "Individual news article detail pages",
      "Authentication with Better Auth (sign in / sign up / sign out)",
      "User profile with editable profile information",
      "Protected user routes",
      "Session management",
      "Google sign-in (when configured)",
      "MongoDB-backed data and user storage",
      "Toast notifications for user actions",
      "Responsive layout for mobile, tablet, and desktop",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth",
      "App Router",
    ],
    implementation:
      "Structured as a Next.js App Router application with route groups for news, categories, profile, and authentication. Better Auth provides the sign-in, sign-up, sign-out, and session handling, while MongoDB stores authentication and user data. News pages render article lists and details, and profile routes are protected so they are only reachable by signed-in users.",
    decisions: [
      "Used Better Auth for authentication so session handling and protected routes stay consistent across the app.",
      "Stored authentication and user-related data in MongoDB, keeping the data layer separate from the UI.",
      "Placed category navigation at the centre of the browsing experience to serve readers who follow specific topics.",
    ],
    liveUrl: "https://bangla-news24-kappa.vercel.app/",
    repoUrl: "https://github.com/asifdev62/banglaNews24.git",
    image: "/banglanews.png",
    imageWidth: 1920,
    imageHeight: 868,
  },
  {
    slug: "fitlog",
    year: "2026",
    role: "Solo developer — interface, client state, persistence",
    name: "FitLog",
    tagline:
      "A workout planner to build a daily plan, save routines for later, and track completion.",
    summary:
      "A fitness-focused web application for exploring workouts, building a daily plan, and saving routines for later.",
    overview:
      "FitLog is a workout planning application built with Next.js, TypeScript, and Tailwind CSS. Users browse a workout library, open detailed workout pages, add up to five workouts to a Today's Plan, save workouts for later, sort their plan, and track completion with live statistics.",
    problem:
      "Planning workouts and remembering what has been completed is easy to lose track of across notes and apps. FitLog gives users one place to assemble a manageable daily routine, keep a shortlist of workouts for later, and see the combined duration and calories of what they have planned.",
    features: [
      "Workout library showing name, target muscles, equipment, difficulty, duration, calories, and rating",
      "Individual workout detail pages with sets, repetitions, and step-by-step instructions",
      "Add a workout to Today's Plan, capped at five workouts per day",
      "Save workouts for later, separate from Today's Plan",
      "Plan management: view, remove, mark as completed, and sort",
      "Automatic plan statistics for total workouts, duration, and calories",
      "Sorting by duration, calories, or rating",
      "Persistence of plan and saved workouts in the browser via localStorage",
      "Toast notifications for add, save, remove, and completion actions",
      "Responsive layout for mobile, tablet, and desktop",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Context API",
      "REST API",
      "localStorage",
      "React Icons",
      "React Hot Toast",
    ],
    implementation:
      "Built with the Next.js App Router and a React Context that holds the plan and saved-workout state. Workout data is retrieved from a REST API for the library and the dynamic workout detail route. Selections and completion status are persisted to localStorage, so the plan and saved list survive refreshes, and the plan view derives totals for count, duration, and calories from the current selection.",
    decisions: [
      "Used React Context plus localStorage instead of a backend so the planning experience works without an account.",
      "Enforced a five-workout cap on Today's Plan to keep daily routines realistic.",
      "Kept saved workouts separate from the daily plan so users can shortlist without committing to a day.",
    ],
    liveUrl: "https://fitlog-black-two.vercel.app/",
    repoUrl: "https://github.com/asifdev62/FitLog-in-Next.js.git",
    image: "/fitlog.png",
    imageWidth: 1920,
    imageHeight: 831,
  },
  {
    slug: "book-vibe",
    year: "2026",
    role: "Solo developer — interface, client state, charts",
    name: "Book Vibe",
    tagline:
      "A book discovery app to explore titles and organise reading lists and wishlists.",
    summary:
      "A book discovery and reading-list web application for exploring books and organising reading selections.",
    overview:
      "Book Vibe is a book library web application built with Next.js, TypeScript, and Tailwind CSS. Users browse available books, open detailed book pages with ratings and reviews, build a reading list and a wishlist, and review reading statistics.",
    problem:
      "Readers often want to track what they plan to read and what they want to buy next without spreadsheets or scattered notes. Book Vibe addresses this by combining book discovery with reading-list and wishlist management and a simple view of reading progress.",
    features: [
      "Browse available books",
      "Detailed book information pages",
      "Book ratings and reviews",
      "Add books to a reading list",
      "Add books to a wishlist",
      "Reading statistics view",
      "Sort books by different options",
      "Responsive layout for mobile, tablet, and desktop",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "DaisyUI",
      "React Context API",
      "React Icons",
      "Recharts",
    ],
    implementation:
      "Built with the Next.js App Router and a React Context that manages the reading list and wishlist across pages. Book data is read from a local dataset and rendered on the home and book-detail pages, while the listed-books and pages-to-read views summarise the user's selections and chart their reading progress with Recharts.",
    decisions: [
      "Used a React Context for the reading list and wishlist so selections stay in sync across pages.",
      "Kept book data local to the project so the app runs without a backend.",
      "Added a statistics view to turn saved selections into readable progress.",
    ],
    liveUrl: "https://bookvibe-sigma.vercel.app/",
    repoUrl: "https://github.com/asifdev62/Book-Vibe-in-Next.js.git",
    image: "/bookvibe.png",
    imageWidth: 1920,
    imageHeight: 865,
  },
];

/**
 * The full-stack projects that pair a Next.js frontend with a separate
 * backend repository, in display order. Used by the resume and the first
 * /projects group.
 */
export const fullStackProjectSlugs = [
  "hireloop",
  "mentorlagbe",
  "booknook",
  "wanderlust",
] as const;

export const fullStackProjects: Project[] = fullStackProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => project !== undefined);

/** The three newest builds featured on the homepage "Latest projects" section. */
export const latestProjectSlugs = [
  "hireloop",
  "mentorlagbe",
  "booknook",
] as const;

export const latestProjects: Project[] = latestProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => project !== undefined);

const fullStackSlugSet = new Set<string>(fullStackProjectSlugs);

/** Remaining projects, shown in their own group on /projects. */
export const otherProjects: Project[] = projects.filter(
  (project) => !fullStackSlugSet.has(project.slug),
);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Other projects, used by the "Related projects" section. */
export function getRelatedProjects(slug: string, limit = 3): Project[] {
  return projects.filter((project) => project.slug !== slug).slice(0, limit);
}
