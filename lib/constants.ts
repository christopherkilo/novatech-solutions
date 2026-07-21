export const SITE = {
  name: "NovaTech Solutions",
  tagline: "Technology Solutions for Modern Businesses",
  description:
    "NovaTech Solutions is a managed IT and consulting partner helping businesses stay secure, productive, and ready to grow.",
  phone: "(555) 014-2200",
  email: "hello@novatech.example",
  address: "480 Innovation Drive, Suite 200, Austin, TX 78701",
  hours: "Mon–Fri 8:00 AM – 6:00 PM",
  copyright: `© ${new Date().getFullYear()} NovaTech Solutions. All rights reserved.`,
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    id: "managed-it",
    title: "Managed IT",
    description:
      "Proactive monitoring, help desk support, and predictable monthly IT operations for growing teams.",
    icon: "Server" as const,
  },
  {
    id: "computer-repair",
    title: "Computer Repair",
    description:
      "Fast diagnostics and repair for workstations, laptops, and peripherals—minimizing downtime.",
    icon: "Wrench" as const,
  },
  {
    id: "networking",
    title: "Networking",
    description:
      "Reliable wired and wireless infrastructure designed for performance, security, and scale.",
    icon: "Network" as const,
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description:
      "Layered defenses, endpoint protection, and practical policies that reduce risk without friction.",
    icon: "ShieldCheck" as const,
  },
  {
    id: "website-development",
    title: "Website Development",
    description:
      "Modern business websites that communicate trust, convert visitors, and stay easy to maintain.",
    icon: "Code2" as const,
  },
  {
    id: "cloud-solutions",
    title: "Cloud Solutions",
    description:
      "Migration, Microsoft 365, and cloud architecture that keep collaboration secure and flexible.",
    icon: "Cloud" as const,
  },
] as const;

export const TESTIMONIALS = [
  {
    id: "1",
    quote:
      "NovaTech turned our reactive IT chaos into a calm, predictable operation. Response times improved overnight.",
    name: "Jordan Hale",
    role: "Operations Director, Northline Logistics",
  },
  {
    id: "2",
    quote:
      "Their cybersecurity recommendations were practical—not overwhelming. We finally feel prepared without slowing the team down.",
    name: "Priya Raman",
    role: "COO, Brightfield Clinics",
  },
  {
    id: "3",
    quote:
      "From network redesign to our new website, NovaTech delivered like a true partner. Clear communication every step.",
    name: "Marcus Chen",
    role: "Founder, Apex Retail Group",
  },
] as const;

export const FAQ_ITEMS = [
  {
    id: "msp",
    question: "What does a managed IT partnership include?",
    answer:
      "Typically monitoring, help desk, patch management, security baselines, backup oversight, and strategic guidance—scoped to your environment and budget.",
  },
  {
    id: "response",
    question: "How quickly do you respond to issues?",
    answer:
      "Priority tickets are triaged immediately during business hours. Critical outages are escalated with clear SLAs defined in your service agreement.",
  },
  {
    id: "remote",
    question: "Do you support remote and hybrid teams?",
    answer:
      "Yes. We support secure remote access, endpoint management, cloud collaboration tools, and consistent policies across office and remote staff.",
  },
  {
    id: "security",
    question: "Can you help with cybersecurity compliance?",
    answer:
      "We implement foundational controls, employee awareness practices, and documentation that support common compliance frameworks for SMBs.",
  },
  {
    id: "websites",
    question: "Do you build and maintain business websites?",
    answer:
      "We design, develop, and maintain modern sites with performance, accessibility, and clear calls to action suited for service businesses.",
  },
  {
    id: "onboarding",
    question: "What does onboarding look like?",
    answer:
      "We start with discovery, inventory your systems, establish baselines, then transition support with documentation your team can actually use.",
  },
] as const;

export const PORTFOLIO_ITEMS = [
  {
    id: "clinic-network",
    title: "Multi-Site Clinic Network",
    category: "Networking",
    summary:
      "Segmented VLAN design and secure Wi-Fi across four clinic locations with centralized monitoring.",
  },
  {
    id: "retail-msp",
    title: "Retail MSP Rollout",
    category: "Managed IT",
    summary:
      "Standardized endpoints, help desk workflows, and monthly reporting for a 60-seat retail operation.",
  },
  {
    id: "cloud-migration",
    title: "Microsoft 365 Migration",
    category: "Cloud Solutions",
    summary:
      "Mailbox and file migration with downtime under two hours and post-move security hardening.",
  },
  {
    id: "security-baseline",
    title: "SMB Security Baseline",
    category: "Cybersecurity",
    summary:
      "Endpoint protection, MFA enforcement, and phishing simulations for a professional services firm.",
  },
  {
    id: "corporate-site",
    title: "Corporate Website Rebuild",
    category: "Website Development",
    summary:
      "Accessible marketing site with service pages, lead form, and measurable conversion improvements.",
  },
  {
    id: "fleet-repair",
    title: "Workstation Refresh Program",
    category: "Computer Repair",
    summary:
      "Lifecycle planning, imaging, and staged hardware replacement with zero surprise outages.",
  },
] as const;

export const ABOUT_STATS = [
  { label: "Years supporting businesses", value: "12+" },
  { label: "Devices under management", value: "4,500+" },
  { label: "Average ticket first response", value: "< 15 min" },
  { label: "Client retention", value: "97%" },
] as const;
