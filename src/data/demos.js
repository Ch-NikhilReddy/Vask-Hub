// ============================================================
// SHOWCASE — sample "websites" across our service categories.
//
// Each demo ships with:
//   1. An embedded CSS mockup preview (self-contained, no images)
//   2. Real, curated website examples from the internet so a
//      business owner can click through and see live results
//   3. A slot for your own hosted demo URL — paste it into
//      LIVE_DEMO_URLS to make the "Live demo" button go live.
// ============================================================

// ---- Paste YOUR demo URLs here ------------------------------
export const LIVE_DEMO_URLS = {
  webRestaurant: null, // e.g. "https://your-demo.example/restaurant"
  webSalon: null,
  webGym: null,
  webClinic: null,
  instagram: null,
  googleListing: null,
  schoolAdmission: null,
  pitchDeck: null,
};

// ---- Curated external links by category ---------------------
export const curatedLinks = {
  web: [
    {
      url: "https://thebombaycanteen.com",
      label: "The Bombay Canteen",
      note: "Vibrant restaurant site — bold photography, menu, reservations",
    },
    {
      url: "https://www.indianaccent.com",
      label: "Indian Accent",
      note: "Fine dining — elegant minimal design, tasting menus, booking",
    },
    {
      url: "https://www.sodabottleopenerwala.com",
      label: "SodaBottleOpenerWala",
      note: "Multi-city café — playful branding, menu PDFs, table booking",
    },
    {
      url: "https://sunbeambagels.com",
      label: "Sunbeam Bagels & Coffee",
      note: "Coffee shop — warm palette, gallery, online ordering",
    },
    {
      url: "https://deadstockcoffee.com",
      label: "Deadstock Coffee",
      note: "Specialty coffee — bold identity, clean layout, social proof",
    },
    {
      url: "https://www.lakmesalon.in",
      label: "Lakmé Salon",
      note: "Salon chain — service catalog, pricing, online booking",
    },
    {
      url: "https://www.greentrends.in",
      label: "Green Trends",
      note: "Salon chain — location finder, service menu, bookings",
    },
    {
      url: "https://www.cult.fit",
      label: "cult.fit",
      note: "Gym & fitness — class schedules, trainer profiles, membership",
    },
    {
      url: "https://skulptfitness.nl",
      label: "Skulpt Fitness",
      note: "Boutique gym — clean layout, class timetable, trainer bios",
    },
    {
      url: "https://www.clove.in",
      label: "Clove Dental",
      note: "Dental chain — doctor profiles, appointment booking, reviews",
    },
    {
      url: "https://narayanahealth.org",
      label: "Narayana Health",
      note: "Hospital — specialty filters, doctor directory, teleconsultation",
    },
  ],
  marketing: [
    {
      url: "https://www.glossier.com",
      label: "Glossier",
      note: "Instagram-first brand — profile-driven aesthetic, UGC content",
    },
    {
      url: "https://www.vagaro.com",
      label: "Vagaro",
      note: "Salon booking platform — Google Business-style listings & reviews",
    },
    {
      url: "https://www.fresha.com",
      label: "Fresha",
      note: "Salon marketplace — strong Google SEO, profile showcases",
    },
    {
      url: "https://www.glossgenius.com",
      label: "GlossGenius",
      note: "Salon marketing — social media templates & profile setup guides",
    },
    {
      url: "https://www.canva.com",
      label: "Canva",
      note: "Content creation — Instagram post templates, social media kits",
    },
    {
      url: "https://www.later.com",
      label: "Later",
      note: "Instagram scheduling — content calendar, analytics, link-in-bio",
    },
  ],
  schools: [
    {
      url: "https://admissions.harvard.edu",
      label: "Harvard Admissions",
      note: "Storytelling-driven admissions — virtual tours, deadlines, CTAs",
    },
    {
      url: "https://admission.stanford.edu",
      label: "Stanford Admissions",
      note: "Bold visuals, clear CTA flow, application checklist",
    },
    {
      url: "https://why.zero.university",
      label: "Why Zero University",
      note: "Modern online university — clean layout, program pages",
    },
    {
      url: "https://dlr-test.training",
      label: "DLR Training Academy",
      note: "Training platform — course catalog, enrollment flow, contact",
    },
    {
      url: "https://www.khanacademy.org",
      label: "Khan Academy",
      note: "Education platform — subject navigation, progress tracking",
    },
  ],
  docs: [
    {
      url: "https://pitch.com",
      label: "Pitch (Deck Tool)",
      note: "Pitch deck builder — templates, clean layouts, data viz",
    },
    {
      url: "https://www.beautiful.ai",
      label: "Beautiful.ai",
      note: "Presentation tool — smart templates, auto-formatting slides",
    },
    {
      url: "https://www.slidescarnival.com",
      label: "SlidesCarnival",
      note: "Free pitch deck templates — clean, professional, downloadable",
    },
    {
      url: "https://www.canva.com/presentations",
      label: "Canva Presentations",
      note: "Deck templates — drag-and-drop, branded layouts, PDF export",
    },
    {
      url: "https://pitchdeckcoach.com",
      label: "Pitch Deck Coach",
      note: "Structure guides — what investors expect, slide-by-slide advice",
    },
  ],
};

// ---- Showcase categories + embedded previews ----------------
export const showcaseCategories = [
  {
    slug: "web",
    title: "Websites for local businesses",
    tagline:
      "Clean, mobile-first sites that turn visits into calls and enquiries — the flagship service.",
    icon: "web",
    demos: [
      {
        id: "webRestaurant",
        kind: "web",
        tone: "#C2502A",
        title: "Restaurant / Café",
        blurb: "Menu, gallery and a book-a-table call button.",
      },
      {
        id: "webSalon",
        kind: "web",
        tone: "#B0487A",
        title: "Salon & Spa",
        blurb: "Services, team and an online booking option.",
      },
      {
        id: "webGym",
        kind: "web",
        tone: "#1F9D6B",
        title: "Fitness / Gym",
        blurb: "Classes, trainers and a membership sign-up CTA.",
      },
      {
        id: "webClinic",
        kind: "web",
        tone: "#2B6CB0",
        title: "Clinic / Dentist",
        blurb: "Treatments, timings and an appointment form.",
      },
    ],
  },
  {
    slug: "marketing",
    title: "Instagram & Google presence",
    tagline:
      "Ready-to-post profiles and listings that make your business easy to find and easy to trust.",
    icon: "marketing",
    demos: [
      {
        id: "instagram",
        kind: "instagram",
        title: "Instagram profile",
        blurb: "Profile setup, bio, content grid and calendar.",
      },
      {
        id: "googleListing",
        kind: "google",
        tone: "#4285F4",
        title: "Google Business listing",
        blurb: "Verified listing with reviews, photos and map.",
      },
    ],
  },
  {
    slug: "schools",
    title: "School & admission pages",
    tagline:
      "Admission landing pages and kits that make enrolling simple for parents.",
    icon: "schools",
    demos: [
      {
        id: "schoolAdmission",
        kind: "school",
        tone: "#8A5CF6",
        title: "Admission landing page",
        blurb:
          "Admission details, brochure download and a one-tap apply button.",
      },
    ],
  },
  {
    slug: "docs",
    title: "Business documents",
    tagline:
      "Pitch decks, proposals and DPRs that look ready for anything.",
    icon: "docs",
    demos: [
      {
        id: "pitchDeck",
        kind: "deck",
        title: "Pitch deck",
        blurb: "A clean cover, story and numbers in a ready-to-share deck.",
      },
    ],
  },
];
