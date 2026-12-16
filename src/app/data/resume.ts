/**
 * Resume content shared by the /resume page and mirrored in
 * `scripts/generate-resume.mjs` (which builds public/resume.pdf).
 */

export const resume = {
  name: "Md Asif Ali",
  role: "Full Stack Developer",
  objective:
    "Full stack developer with hands-on experience building end-to-end web applications using React.js, Next.js, Node.js, Express.js, and MongoDB. Skilled in designing REST APIs, modeling data, implementing secure authentication with JWT and Better Auth, and shipping responsive interfaces on top of them. Seeking a full stack developer role where I can own features from database to UI, write maintainable code, and grow within a collaborative engineering team.",
  skills: [
    "JavaScript (ES6+)",
    "TypeScript",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST API Development",
    "JWT & Better Auth",
    "HTML5 & CSS3",
    "Tailwind CSS",
    "Git, GitHub & Vercel",
  ],
  strengths: ["Problem Solving", "Teamwork", "Communication"],
  projects: [
    {
      name: "MentorLagbe",
      subtitle: "Online Tuition Management Platform",
      meta: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Better Auth",
      ],
      links: [
        { label: "Live Demo", href: "https://mentor-lagbe-rouge.vercel.app/" },
        {
          label: "Frontend",
          href: "https://github.com/asifdev62/MentorLagbe",
        },
        {
          label: "Backend",
          href: "https://github.com/asifdev62/MentorLagbe-Server",
        },
      ],
      description:
        "A full-stack platform connecting students, tutors, and guardians through online tuition listings and applications.",
      bullets: [
        "Built full-stack tuition browsing with search and multi-filtering by class, subject, location, and tuition type.",
        "Implemented end-to-end application flows, status tracking, and bookmarking over REST APIs.",
        "Developed role-based dashboards for students, tutors, and admins using Better Auth with protected routes.",
      ],
    },
    {
      name: "BookNook",
      subtitle: "Online Library Management Platform",
      meta: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
      ],
      links: [
        { label: "Live Demo", href: "https://book-nook-ivory.vercel.app/" },
        { label: "Frontend", href: "https://github.com/asifdev62/BookNook" },
        {
          label: "Backend",
          href: "https://github.com/asifdev62/BookNook-Server",
        },
      ],
      description:
        "A full-stack library platform for discovering books, managing personal collections, and handling borrowing requests.",
      bullets: [
        "Designed REST endpoints with Express.js and MongoDB for books, collections, and borrowings.",
        "Developed book discovery, search, collection management, and complete borrowing workflows.",
        "Secured private routes with JWT-based authentication and Next.js Proxy.",
      ],
    },
    {
      name: "Wanderlust",
      subtitle: "Travel Destination & Booking Platform",
      meta: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Better Auth",
      ],
      links: [
        {
          label: "Live Demo",
          href: "https://wanderlust-gamma-pink.vercel.app/",
        },
        {
          label: "Frontend",
          href: "https://github.com/asifdev62/Wanderlust",
        },
        {
          label: "Backend",
          href: "https://github.com/asifdev62/wanderlust-server",
        },
      ],
      description:
        "A full-stack travel platform for exploring destinations, managing travel listings, and handling booking requests.",
      bullets: [
        "Built booking workflows and connected REST APIs with MongoDB for listings and booking data.",
        "Developed responsive destination browsing and detailed destination pages with Next.js and Tailwind CSS.",
        "Implemented authenticated destination submission and management features using Better Auth.",
      ],
    },
  ],
  education: {
    institution: "Asian University of Bangladesh",
    period: "2024 – 2028 (Expected)",
    degree:
      "Bachelor of Science in Computer Science and Engineering (BSc in CSE)",
    cgpa: "3.60 / 4.00",
    languages: "Bengali (Native), English (Professional Working Proficiency)",
  },
} as const;

export const resumeLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/asifali62/" },
  { label: "GitHub", href: "https://github.com/asifdev62" },
  { label: "Portfolio", href: "https://mdasifali-eight-orcin-18.vercel.app/" },
] as const;
