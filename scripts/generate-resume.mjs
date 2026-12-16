// Generates public/resume.pdf from the content shown on /resume.
// Run with: npm run resume
import PDFDocument from "pdfkit";
import { createWriteStream, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "public");
mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "resume.pdf");

const COLORS = {
  ink: "#262626",
  body: "#3a3a3a",
  muted: "#5c5c5c",
  subtle: "#a8a8a8",
  rule: "#9a9a9a",
  strongRule: "#2f2f2f",
  band: "#4a4a4a",
};

const MM = 72 / 25.4;

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 0, bottom: 0, left: 0, right: 0 },
  bufferPages: true,
  info: {
    Title: "MD Asif Ali - Resume",
    Author: "MD Asif Ali",
    Subject: "Full Stack Developer Resume",
  },
});

doc.pipe(createWriteStream(outPath));

let pages = 1;
doc.on("pageAdded", () => {
  pages += 1;
});

const PAGE_W = doc.page.width;
const PAGE_H = doc.page.height;
const LEFT = 19 * MM;
const CONTENT_W = PAGE_W - LEFT * 2;
const CONTENT_BOTTOM = PAGE_H - 14 * MM;
const BAND_H = 7 * MM;

let y = 12 * MM;

function setFont(font, size, color) {
  doc.font(font).fontSize(size).fillColor(color);
}

/** Draws a wrapped paragraph at the current y and advances y past it. */
function writeWrapped(text, options = {}) {
  const {
    x = LEFT,
    width = CONTENT_W,
    font = "Helvetica",
    size = 9.4,
    color = COLORS.body,
    lineGap = 2.5,
    align = "left",
    characterSpacing = 0,
  } = options;

  setFont(font, size, color);
  doc.text(text, x, y, { width, lineGap, align, characterSpacing });
  y = doc.y;
}

/** Measures text using the requested font/size without moving the cursor. */
function textWidth(text, options = {}) {
  const { font = "Helvetica", size = 9.4, characterSpacing = 0 } = options;
  setFont(font, size, COLORS.body);
  return doc.widthOfString(text, { characterSpacing });
}

/** Draws a single inline run at an explicit position and returns its width. */
function drawInline(text, x, yTop, options = {}) {
  const {
    font = "Helvetica",
    size = 9.4,
    color = COLORS.body,
    characterSpacing = 0,
    link,
    underline = false,
  } = options;

  setFont(font, size, color);
  doc.text(text, x, yTop, {
    lineBreak: false,
    characterSpacing,
    link,
    underline,
  });
  return doc.widthOfString(text, { characterSpacing });
}

function drawBullet(x, yTop) {
  const size = 1.5 * MM;
  doc
    .circle(x + size / 2, yTop + size / 2, size / 2)
    .fillColor(COLORS.body)
    .fill();
}

function sectionHeading(title) {
  y += 4.4 * MM;
  setFont("Helvetica-Bold", 9.4, COLORS.ink);
  doc.text(title.toUpperCase(), LEFT, y, {
    width: CONTENT_W,
    characterSpacing: 0.75,
    lineBreak: false,
  });
  y += 9.4 * 1.1 + 2.4 * MM;
}

function sectionRule() {
  y += 3.2 * MM;
  doc
    .moveTo(LEFT, y)
    .lineTo(LEFT + CONTENT_W, y)
    .lineWidth(0.6)
    .strokeColor(COLORS.rule)
    .stroke();
}

// ---------------------------------------------------------------------------
// Header
// ---------------------------------------------------------------------------
setFont("Helvetica-Bold", 32, COLORS.ink);
doc.text("MD ASIF ALI", LEFT, y, {
  width: CONTENT_W,
  align: "center",
  characterSpacing: 0.32,
  lineGap: -4.4,
});
y = doc.y;

y += 1.5 * MM;
setFont("Helvetica", 13.5, COLORS.body);
doc.text("Full Stack Developer", LEFT, y, {
  width: CONTENT_W,
  align: "center",
  characterSpacing: 0.135,
  lineGap: 0.6,
});
y = doc.y;

y += 4.2 * MM;
const contact = [
  { text: "+880 1823-059188", link: "tel:+8801823059188" },
  { text: "asif62n@gmail.com", link: "mailto:asif62n@gmail.com" },
  { text: "Mirpur, Dhaka, Bangladesh" },
];
const contactSize = 9.2;
const contactGap = 7 * MM;
const contactWidths = contact.map((item) =>
  textWidth(item.text, { size: contactSize }),
);
const contactRowWidth =
  contactWidths.reduce((total, width) => total + width, 0) +
  contactGap * (contact.length - 1);
let contactX = LEFT + (CONTENT_W - contactRowWidth) / 2;
const contactY = y;
contact.forEach((item, index) => {
  drawInline(item.text, contactX, contactY, {
    size: contactSize,
    link: item.link,
  });
  contactX += contactWidths[index] + contactGap;
});
y = contactY + contactSize * 1.2;

y += 2.8 * MM;
const headerLinks = [
  { label: "LINKEDIN", url: "https://www.linkedin.com/in/asifali62/" },
  { label: "GITHUB", url: "https://github.com/asifdev62" },
  { label: "PORTFOLIO", url: "https://mdasifali-eight-orcin-18.vercel.app/" },
];
const linkSize = 8.2;
const linkSpacing = 0.66;
const linkSidePad = 3 * MM;
const linkWidths = headerLinks.map((link) =>
  textWidth(link.label, {
    font: "Helvetica-Bold",
    size: linkSize,
    characterSpacing: linkSpacing,
  }),
);
const linkSepWidth = textWidth("|", { size: linkSize });
const headerLinksWidth =
  linkWidths.reduce((total, width) => total + width, 0) +
  (headerLinks.length - 1) * (linkSidePad * 2 + linkSepWidth);
let headerLinkX = LEFT + (CONTENT_W - headerLinksWidth) / 2;
const headerLinksY = y;
headerLinks.forEach((link, index) => {
  if (index > 0) {
    drawInline("|", headerLinkX, headerLinksY, {
      size: linkSize,
      color: "#bdbdbd",
    });
    headerLinkX += linkSepWidth + linkSidePad;
  }
  drawInline(link.label, headerLinkX, headerLinksY, {
    font: "Helvetica-Bold",
    size: linkSize,
    color: COLORS.ink,
    characterSpacing: linkSpacing,
    link: link.url,
  });
  headerLinkX += linkWidths[index] + linkSidePad;
});
y = headerLinksY + linkSize * 1.2;

y += 4.2 * MM;
doc
  .moveTo(LEFT, y)
  .lineTo(LEFT + CONTENT_W, y)
  .lineWidth(0.9)
  .strokeColor(COLORS.strongRule)
  .stroke();

// ---------------------------------------------------------------------------
// Career Objective
// ---------------------------------------------------------------------------
sectionHeading("Career Objective");
writeWrapped(
  "Full stack developer with hands-on experience building end-to-end web applications using React.js, Next.js, Node.js, Express.js, and MongoDB. Skilled in designing REST APIs, modeling data, implementing secure authentication with JWT and Better Auth, and shipping responsive interfaces on top of them. Seeking a full stack developer role where I can own features from database to UI, write maintainable code, and grow within a collaborative engineering team.",
  { size: 9.4, lineGap: 3.2, align: "justify" },
);
sectionRule();

// ---------------------------------------------------------------------------
// Technical Skills
// ---------------------------------------------------------------------------
sectionHeading("Technical Skills");
const skills = [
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
];
const skillSize = 9.4;
const skillGap = 7 * MM;
const skillColumnWidth = (CONTENT_W - 2 * skillGap) / 3;
const skillLineHeight = skillSize * 1.35;
const skillRowGap = 1.25 * MM;
const skillRowHeight = skillLineHeight + skillRowGap;
const skillRows = 4;
const skillsTop = y;
skills.forEach((skill, index) => {
  const column = Math.floor(index / skillRows);
  const row = index % skillRows;
  const sx = LEFT + column * (skillColumnWidth + skillGap);
  const sy = skillsTop + row * skillRowHeight;
  drawBullet(sx + 0.6 * MM, sy + 1.45 * MM);
  drawInline(skill, sx + 4.2 * MM, sy, { size: skillSize });
});
y = skillsTop + skillRows * skillLineHeight + (skillRows - 1) * skillRowGap;

y += 2.4 * MM;
const strengthsLabelWidth = drawInline("Additional strengths:", LEFT, y, {
  font: "Helvetica-Bold",
  size: 9.4,
  color: COLORS.ink,
});
drawInline(
  " Problem Solving · Teamwork · Communication",
  LEFT + strengthsLabelWidth,
  y,
  { size: 9.4, color: COLORS.muted },
);
y += skillLineHeight;
sectionRule();

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------
const projects = [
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
      { label: "Frontend", href: "https://github.com/asifdev62/MentorLagbe" },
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
      { label: "Frontend", href: "https://github.com/asifdev62/Wanderlust" },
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
];

sectionHeading("Projects");

projects.forEach((project, projectIndex) => {
  const metaSize = 8.5;
  const metaY = y;
  let metaX = LEFT;
  project.meta.forEach((item, index) => {
    if (index > 0) {
      metaX += 1 * MM;
      const sepWidth = drawInline("·", metaX, metaY, {
        size: metaSize,
        color: COLORS.subtle,
      });
      metaX += sepWidth + 1 * MM;
    }
    metaX += drawInline(item, metaX, metaY, {
      size: metaSize,
      color: COLORS.muted,
    });
  });
  y = metaY + metaSize * 1.4;

  y += 0.3 * MM;
  const titleY = y;
  const titleSize = 10.1;
  const nameWidth = drawInline(project.name, LEFT, titleY, {
    font: "Helvetica-Bold",
    size: titleSize,
    color: COLORS.ink,
  });
  drawInline(` — ${project.subtitle}`, LEFT + nameWidth, titleY, {
    size: titleSize - 0.2,
    color: COLORS.body,
  });

  const projectLinkSize = 8.2;
  const projectLinkPad = 1.2 * MM;
  const projectLinkWidths = project.links.map((link) =>
    textWidth(link.label, { size: projectLinkSize }),
  );
  const projectSepWidth = textWidth("|", { size: projectLinkSize });
  const projectLinksWidth =
    projectLinkWidths.reduce((total, width) => total + width, 0) +
    (project.links.length - 1) *
      (projectSepWidth + projectLinkPad * 2);
  let projectLinkX = LEFT + CONTENT_W - projectLinksWidth;
  const projectLinksY = titleY + (titleSize - projectLinkSize) * 0.72;

  project.links.forEach((link, index) => {
    if (index > 0) {
      drawInline("|", projectLinkX, projectLinksY, {
        size: projectLinkSize,
        color: COLORS.subtle,
      });
      projectLinkX += projectSepWidth + projectLinkPad;
    }
    drawInline(link.label, projectLinkX, projectLinksY, {
      size: projectLinkSize,
      color: COLORS.muted,
      link: link.href,
      underline: true,
    });
    projectLinkX += projectLinkWidths[index] + projectLinkPad;
  });
  y = titleY + titleSize * 1.3;

  y += 1 * MM;
  writeWrapped(project.description, {
    size: 9.4,
    lineGap: 2.5,
    color: COLORS.body,
  });

  y += 1.1 * MM;
  const bulletIndent = 4.2 * MM;
  project.bullets.forEach((bullet, bulletIndex) => {
    const bulletY = y;
    drawBullet(LEFT + 0.6 * MM, bulletY + 1.45 * MM);
    writeWrapped(bullet, {
      x: LEFT + bulletIndent,
      width: CONTENT_W - bulletIndent,
      size: 9.4,
      lineGap: 2.3,
      color: COLORS.body,
    });
    if (bulletIndex < project.bullets.length - 1) {
      y += 0.35 * MM;
    }
  });

  if (projectIndex < projects.length - 1) {
    y += 2.9 * MM;
  }
});

sectionRule();

// ---------------------------------------------------------------------------
// Education
// ---------------------------------------------------------------------------
sectionHeading("Education");
const educationMetaY = y;
const institutionWidth = drawInline(
  "Asian University of Bangladesh",
  LEFT,
  educationMetaY,
  { size: 8.5, color: COLORS.muted },
);
const educationSepX = LEFT + institutionWidth + 1 * MM;
const educationSepWidth = drawInline("|", educationSepX, educationMetaY, {
  size: 8.5,
  color: COLORS.subtle,
});
drawInline(
  "2024 – 2028 (Expected)",
  educationSepX + educationSepWidth + 1 * MM,
  educationMetaY,
  { size: 8.5, color: COLORS.muted },
);
y = educationMetaY + 8.5 * 1.4;

y += 0.3 * MM;
setFont("Helvetica-Bold", 10.1, COLORS.ink);
doc.text(
  "Bachelor of Science in Computer Science and Engineering (BSc in CSE)",
  LEFT,
  y,
  { width: CONTENT_W, lineGap: 1.45 },
);
y = doc.y;

y += 1 * MM;
const educationSize = 9.4;
const educationDescY = y;
const cgpaLabelWidth = drawInline("CGPA:", LEFT, educationDescY, {
  font: "Helvetica-Bold",
  size: educationSize,
  color: COLORS.body,
});
let educationX = LEFT + cgpaLabelWidth;
educationX += drawInline(" 3.60 / 4.00", educationX, educationDescY, {
  size: educationSize,
  color: COLORS.body,
});
educationX += 1.4 * MM;
educationX += drawInline("·", educationX, educationDescY, {
  size: educationSize,
  color: COLORS.subtle,
});
educationX += 1.4 * MM;
const languagesLabelWidth = drawInline("Languages:", educationX, educationDescY, {
  font: "Helvetica-Bold",
  size: educationSize,
  color: COLORS.body,
});
drawInline(
  " Bengali (Native), English (Professional Working Proficiency)",
  educationX + languagesLabelWidth,
  educationDescY,
  { size: educationSize, color: COLORS.body },
);
y = educationDescY + educationSize * 1.42;

// ---------------------------------------------------------------------------
// Footer band + checks
// ---------------------------------------------------------------------------
doc
  .rect(0, PAGE_H - BAND_H, PAGE_W, BAND_H)
  .fillColor(COLORS.band)
  .fill();

if (y > CONTENT_BOTTOM) {
  console.warn(
    `Warning: resume content exceeds the content area by ${(y - CONTENT_BOTTOM).toFixed(1)}pt`,
  );
}
if (pages > 1) {
  console.warn(`Warning: resume spilled onto ${pages} pages`);
}

doc.end();

await new Promise((resolve, reject) => {
  doc.on("end", resolve);
  doc.on("error", reject);
});

console.log(
  `Resume written to ${outPath} (${pages} page, content ends at ${y.toFixed(1)}pt of ${CONTENT_BOTTOM.toFixed(1)}pt)`,
);
