import schoolErpPreview from "./assets/projects/school-erp-preview.svg";
import ulotekPreview from "./assets/projects/ulotek-preview.svg";
import escrowPreview from "./assets/projects/rizzbase-escrow-preview.svg";
import ijDrivesScreenshot from "./assets/projects/ij-drives-screenshot.svg";
import athenaeumScreenshot from "./assets/projects/athenaeum-screenshot.svg";
import axiomPreview from "./assets/projects/axiom-core-preview.svg";
import trackSkillPreview from "./assets/projects/trackskill-preview.svg";

export const CONTACT = {
  email: "gro.tec@grotec.dev",
  whatsappDisplay: "+234 708 713 8267",
  whatsappUrl:
    "https://wa.me/2347087138267?text=Hello%20GroTec%2C%20I%20saw%20your%20website%20and%20I%20want%20to%20discuss%20a%20website%20or%20software%20project%20for%20my%20organisation.",
  instagram: "https://instagram.com/grotec.dev",
  x: "https://x.com/Grotecdev",
  github: "https://github.com/grotec-dev",
  linkedin: "https://linkedin.com/company/grotec",
  foundedYear: "2026",
};

export function whatsappFor(topic) {
  return `https://wa.me/2347087138267?text=${encodeURIComponent(
    `Hello GroTec, I saw your website and I want to discuss ${topic} for my organisation.`
  )}`;
}

export const SERVICES = [
  {
    id: "business-websites",
    title: "Business websites",
    summary:
      "Websites that explain what you do, show proof, and turn visitors into WhatsApp enquiries.",
    audience: "Schools, clinics, hotels, firms, real estate teams, restaurants and growing companies.",
    includes: ["Clear service pages", "WhatsApp enquiry path", "Mobile-first design", "Search and share setup"],
    firstStep: "Tell us what customers should do after visiting your site.",
  },
  {
    id: "custom-business-systems",
    title: "Custom business systems",
    summary:
      "Dashboards and internal tools for records, approvals, payments, inventory, staff work and reports.",
    audience: "Organisations tired of paper files, scattered spreadsheets and lost records.",
    includes: ["Role-based access", "Records and reports", "Payment workflows", "Audit-friendly history"],
    firstStep: "Show us the manual process that slows your team down.",
  },
  {
    id: "school-software",
    title: "School software",
    summary:
      "Portals for admissions, fees, attendance, results, timetables and parent communication, branded for each school.",
    audience: "Private schools, coding schools and training centres.",
    includes: ["Student and parent portals", "Fees and results", "Attendance and timetable", "School branding"],
    firstStep: "Ask for a demo and tell us how your school runs today.",
  },
  {
    id: "web-mobile-apps",
    title: "Web and mobile apps",
    summary:
      "Customer-facing apps and portals with secure sign-in, payments where needed, and support after launch.",
    audience: "Founders and businesses launching a product or digitising a service.",
    includes: ["Product planning", "Web or mobile build", "Testing and launch support", "Improvements after release"],
    firstStep: "Share the problem, the user, and what success should look like.",
  },
];

export const PROJECTS = [
  {
    id: "school-erp",
    image: schoolErpPreview,
    imageAlt: "Rendered preview of the School-erp demo dashboard with fake school data",
    imageCaption: "Product preview · Fake demo data",
    featured: true,
    title: "School-erp",
    label: "GroTec project · Live demo with fake data",
    year: "2026 to 2027",
    summary:
      "A rebrandable school portal for student records, timetable, attendance, CBT, results, fees and announcements. Each school deployment can carry its own logo and identity.",
    proof: ["Admin, teacher, student and parent roles", "Results, fees and timetable in one portal", "Demo uses fake data only"],
    href: "https://school-erp-demo-pohk.onrender.com",
    action: "Try the demo",
    note: "First load may take about one minute on free hosting.",
  },
  {
    id: "ulotek",
    image: ulotekPreview,
    imageAlt: "Rendered preview of Ulotek fee installments, parent progress and certificate verification with fake demo data",
    imageCaption: "Product preview · Fake demo data",
    featured: true,
    title: "Ulotek",
    label: "GroTec 47 day challenge · Live demo with fake data",
    year: "2026 to 2027",
    summary:
      "Coding school management built around fees paid in parts, bank transfer confirmation, attendance, assignments, parent progress and certificate verification.",
    proof: ["Part payments and transfer confirmation", "Parent progress view", "Public certificate verification"],
    href: "https://ulotek-demo.onrender.com",
    action: "Try the demo",
    note: "Card payment is not active in the public demo.",
  },
  {
    id: "rizzbase-escrow",
    image: escrowPreview,
    imageAlt: "Rendered terminal preview showing Rizzbase Escrow danger bench results on fake data",
    imageCaption: "Proof preview · Fake data",
    featured: true,
    title: "Rizzbase Escrow",
    label: "Open source · Fake and staging validation",
    year: "2026",
    summary:
      "A local-first security gate between AI agents and databases. Risky actions are simulated, judged, approved, executed once, receipted and reversible where permitted.",
    proof: ["Danger bench for destructive actions", "Exact-action approval", "Signed receipts"],
    href: "https://github.com/Ikedi-21/rizzbase-escrow",
    action: "View on GitHub",
    note: "Production claims wait for security review.",
  },
  {
    id: "ij-drives",
    image: ijDrivesScreenshot,
    imageAlt: "Screenshot of the IJ-Drives Nigerian transport marketplace demo",
    imageCaption: "Project screenshot · Demo",
    featured: true,
    title: "IJ-Drives",
    label: "Transport marketplace demo",
    year: "2026",
    summary:
      "A Nigerian multi-modal transport marketplace demo for comparing land, rail, sea and air options, with wallet payment and a guided booking flow.",
    proof: ["Route comparison", "Digital wallet flow", "Four-step booking journey"],
    href: "https://github.com/Ikedi-21/IJ-Drives",
    action: "View on GitHub",
  },
  {
    id: "athenaeum-ikedi",
    image: athenaeumScreenshot,
    imageAlt: "Screenshot of the Athenaeum-Ikedi academic library system",
    imageCaption: "Project screenshot",
    featured: false,
    title: "Athenaeum-Ikedi",
    label: "Academic library system",
    year: "2026",
    summary:
      "A library management system for cataloguing books, patron borrowing, reservation queues, overdue fines and audit logs.",
    proof: ["Catalogue and borrowing", "Reservation queues", "Overdue fines and audit history"],
    href: "https://github.com/Ikedi-21/Athenaeum-Ikedi",
    action: "View on GitHub",
  },
  {
    id: "axiom-core",
    image: axiomPreview,
    imageAlt: "Rendered preview of Axiom Core state registry, API and audit workflow",
    imageCaption: "Product preview",
    featured: false,
    title: "Axiom Core",
    label: "Engineering build · 2024",
    year: "2024",
    summary:
      "A state registry and workflow foundation built with FastAPI, focused on structured records, APIs and audit-friendly state changes.",
    proof: ["System architecture", "API design", "State management"],
  },
  {
    id: "trackskill",
    image: trackSkillPreview,
    imageAlt: "Rendered preview of TrackSkill work and skill tracking board",
    imageCaption: "Product preview",
    featured: false,
    title: "TrackSkill",
    label: "Engineering build · 2024",
    year: "2024",
    summary:
      "A technical project management and skill tracking platform for organising work, people and progress.",
    proof: ["Workflow tracking", "Skill records", "Frontend and interface design"],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);
