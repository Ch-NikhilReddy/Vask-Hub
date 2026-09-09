// ============================================================
// Seed content — used automatically when Supabase credentials
// aren't configured (or the tables are empty), so the site is
// fully functional out of the box.
//
// The service/team shapes below mirror the Supabase columns:
//   services(id, slug, title, tagline, description, icon,
//            delivery_badge, order_index, active)
//   service_features(id, service_id, label, order_index)
//   team_members(id, name, role, bio, initials, accent, order_index)
// ============================================================

export const SITE = {
  company: "VASK HUB",
  legalName: "VASK HUB PRIVATE LIMITED",
  email: "vaskhubofficial@gmail.com",
  city: "Your City, India",
  tagline: "Digital Solutions for Local Businesses",
};

export const seedServices = [
  {
    slug: "web",
    title: "Website Development",
    tagline: "Responsive, mobile-friendly websites that make your business look professional online.",
    description:
      "Mobile-first websites with everything a local business needs to turn visits into enquiries.",
    icon: "web",
    deliveryBadge: "2–7 days",
    features: [
      "Contact & enquiry button",
      "Google Maps embed",
      "Contact & enquiry form",
      "Basic SEO",
      "Custom design & layout",
      "Services & offers pages",
      "Photo & text integration",
      "Hosting assistance",
    ],
  },
  {
    slug: "marketing",
    title: "Digital Marketing Packs",
    tagline: "Get visible on Instagram and Google fast, with content and creatives ready to post.",
    description:
      "Complete setup packs that make your business easy to find online and easy to trust.",
    icon: "marketing",
    deliveryBadge: "From 3 days",
    features: [
      "Instagram profile setup",
      "Content calendar",
      "Post graphics (4–8 / month)",
      "Google Business Profile setup",
      "Digital visiting card",
      "Promotional creatives",
      "Caption writing & posting guidance",
      "Reply templates",
    ],
  },
  {
    slug: "schools",
    title: "School & Institution Kits",
    tagline: "Everything a school or coaching centre needs to admit students and look organised.",
    description:
      "A complete set of admission and branding materials, tailored to how schools actually admit students.",
    icon: "schools",
    deliveryBadge: "Kit based",
    features: [
      "Admission poster & creatives",
      "Brochure / prospectus layout",
      "ID card design",
      "Timetable design",
      "Admission landing page",
      "Admission form link",
      "Print-ready files",
      "Enquiry form setup",
    ],
  },
  {
    slug: "docs",
    title: "Business Documentation",
    tagline: "Pitch decks, proposals, and DPRs that make your business look ready for anything.",
    description:
      "Professional documents that make startups, businesses, and students look ready for anything.",
    icon: "docs",
    deliveryBadge: "Fast draft",
    features: [
      "Pitch decks for startups",
      "Business proposals",
      "DPRs (Detailed Project Reports)",
      "Presentations for teams & students",
      "Content structuring & writing",
      "Numbers, charts & tables",
      "Print-ready & PDF exports",
      "Editable templates",
    ],
  },
];

export const seedTeam = [
  {
    name: "Akshaya",
    role: "Chief Executive Officer",
    initials: "A",
    accent: true,
    bio: "Leads vision, client relationships, and delivery — making sure every project lands on time and on promise.",
  },
  {
    name: "Rishi",
    role: "Chief Financial Officer",
    initials: "R",
    accent: false,
    bio: "Keeps pricing transparent, operations sharp, and the numbers honest — so small businesses can trust every quote.",
  },
];

export const values = [
  {
    num: "01",
    title: "Delivered in days",
    body: "Most projects are live within a week — not stretched across months of back-and-forth.",
  },
  {
    num: "02",
    title: "Transparent pricing",
    body: "Clear, affordable pricing designed for small businesses, with no hidden add-ons.",
  },
  {
    num: "03",
    title: "One team, end to end",
    body: "Design, development, and content handled by one team — no juggling vendors.",
  },
  {
    num: "04",
    title: "Local understanding",
    body: "We build for how local businesses really operate — not for big-company templates.",
  },
];

export const steps = [
  {
    icon: "chat",
    title: "Tell us what you need",
    body: "Email us a few details about your business, and we'll scope it the same day.",
  },
  {
    icon: "spark",
    title: "We design & build",
    body: "Our team designs, develops, and writes your content. You review and we fine-tune.",
  },
  {
    icon: "check",
    title: "You go live",
    body: "Your website, profiles, or documents are live and ready — with everything you need to keep growing.",
  },
];

export const stats = [
  { value: "2–7", suffix: " days", label: "to deliver" },
  { value: "4", suffix: "", label: "service lines" },
  { value: "One", suffix: "", label: "team, end to end" },
];