/* =====================================================================
   SITE CONFIG — the ONE file to edit when reusing this template.
   ---------------------------------------------------------------------
   Change the business details, colours, services, prices, reviews, areas,
   FAQs and feature switches below. app.js fills the page from this file,
   so you should not need to touch index.html for day-to-day edits.
   Keep the matching fallback text in index.html roughly in sync for
   visitors with JavaScript disabled (optional but tidy).
   ===================================================================== */

window.SITE_CONFIG = {
  /* ---------- Template preview notice ---------- */
  templatePreview: {
    enabled: true,
    text: "WINJO Digital Template Preview — Plumbing & Heating. All business details, prices and reviews on this page are example data.",
  },

  /* ---------- Brand ---------- */
  brand: {
    name: "Northshore Plumbing & Heating",
    shortName: "Northshore",
    tagline: "Plumbing & Heating",
    region: "Fylde Coast & Lancashire",
    siteUrl: "https://template-plumbing-heating.vercel.app",
  },

  /* ---------- Colours (applied as CSS variables) ---------- */
  theme: {
    blue: "#0B3D91",
    blueDark: "#072A66",
    blueLight: "#E8EEF9",
    ice: "#F8FAFC",
    accent: "#EA580C",
    accentDark: "#C2410C",
    ink: "#0F172A",
  },

  /* ---------- Contact ----------
     01253 496xxx and 07700 900xxx are Ofcom-reserved drama / fictional
     numbers, used here so the demo never rings a real person. */
  contact: {
    phoneDisplay: "01253 496003",
    phoneTel: "01253496003",
    whatsappDisplay: "07700 900103",
    whatsappIntl: "447700900103",
    email: "hello@example.com",
    hours: "Office: Mon–Fri 8am–6pm, Sat 9am–1pm",
    baseTown: "Lytham St Annes",
  },

  /* ---------- Feature switches ---------- */
  features: {
    emergencyStrip: true,   // 24/7 emergency callout top strip
    whatsapp: true,         // WhatsApp buttons and summary option
    stickyMobileBar: true,  // bottom bar on phones
    pricing: true,          // transparent pricing guide
    reviews: true,
    areas: true,
    faq: true,
    gallery: true,          // photo gallery section
  },

  /* ---------- Emergency strip ---------- */
  emergencyStrip: {
    label: "24/7 Emergency Callouts",
    detail: "Burst pipes, leaks & no heating",
  },

  /* ---------- Photos ----------
     Local royalty-free photos in assets/images/. Swap the files or paths
     for the client's own photos (keep them under 300KB, at least 800px wide). */
  images: {
    galleryTitle: "Plumbing & heating work, done properly",
    galleryIntro: "From boiler servicing to radiator installs and bathroom plumbing — careful work, left clean and tidy.",
    gallery: [
      { src: "/assets/images/boiler-engineer.jpg", alt: "Heating engineer servicing the inside of a wall-mounted boiler", caption: "Boiler servicing & repairs" },
      { src: "/assets/images/radiator-installation.jpg", alt: "Engineer fitting a valve to a white radiator", caption: "Radiators & central heating" },
      { src: "/assets/images/pipe-fittings.jpg", alt: "Plumber tightening pipe fittings beneath a sink", caption: "Pipework & leak repairs" },
      { src: "/assets/images/modern-bathroom.jpg", alt: "Tiled bathroom with basin, bath and chrome taps", caption: "Bathroom plumbing" },
    ],
  },

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Plumbing, Heating & Boiler Specialists · Fylde Coast & Lancashire",
    headline: "Fast, reliable plumbing & heating you can trust",
    highlight: "you can trust",
    sub: "From burst pipes and boiler breakdowns to new installations and annual services — fixed upfront quotes, tidy work and engineers who turn up when they say they will.",
    points: ["Fixed upfront quotes", "Tidy, respectful engineers", "Same-day emergency help"],
  },

  /* ---------- Hero triage card ---------- */
  triage: {
    title: "What do you need help with?",
    sub: "Pick one and we'll tailor the next step.",
    options: [
      { id: "burst",   label: "Burst Pipe",     hint: "Emergency", icon: "drop",    tone: "emergency", service: "emergency", urgency: "emergency" },
      { id: "hotwater",label: "No Hot Water",   hint: "Urgent",    icon: "flame",   tone: "urgent",    service: "repair",    urgency: "today" },
      { id: "install", label: "Boiler Install", hint: "Planned",   icon: "boiler",  tone: "planned",   service: "install",   urgency: "flexible" },
      { id: "service", label: "Annual Service", hint: "Planned",   icon: "spanner", tone: "planned",   service: "service",   urgency: "flexible" },
    ],
    callPrompt: "Water pouring or smell of gas? Call now — if you smell gas, call the National Gas Emergency line on 0800 111 999 first.",
  },

  /* ---------- Trust & safety bar ---------- */
  trust: [
    { icon: "shield", title: "Gas Safe Registered", text: "Reg. No. 000000 (placeholder)" },
    { icon: "pound",  title: "No Call-Out Charge",  text: "Clear pricing before we visit" },
    { icon: "badge",  title: "Up to 10-Year Boiler Warranties", text: "On qualifying new installations" },
    { icon: "tag",    title: "Fixed Upfront Quotes", text: "Know the price before we start" },
  ],

  /* ---------- Services ---------- */
  services: [
    { icon: "boiler",  title: "Boiler Installations", text: "New combi, system and regular boilers, supplied and fitted with manufacturer warranties.", service: "install" },
    { icon: "spanner", title: "Boiler Servicing & Repairs", text: "Annual services to keep your warranty valid, plus fast fault-finding and repairs.", service: "service" },
    { icon: "drop",    title: "Emergency Plumbing", text: "Burst pipes, major leaks, blocked drains and overflowing tanks — help when you need it most.", service: "emergency" },
    { icon: "radiator",title: "Central Heating & Radiators", text: "Radiator swaps, power flushing, pumps, valves and controls for a warmer, more efficient home.", service: "heating" },
    { icon: "cert",    title: "Landlord Gas Safety Certificates (CP12)", text: "Annual landlord gas safety checks and certificates, with reminders before yours expires.", service: "cp12" },
    { icon: "bath",    title: "Bathroom Plumbing", text: "Taps, showers, toilets, wastes and full bathroom plumbing for renovations and refits.", service: "bathroom" },
  ],

  /* ---------- Enquiry form ---------- */
  enquiry: {
    endpoint: "/api/enquiry",   // Vercel function that emails the lead (see README)
    sendLabel: "Send my request",
  },

  /* ---------- Quote selector ---------- */
  quote: {
    title: "Get your boiler & heating quote",
    sub: "Five quick questions. We only ask for your contact details at the end.",
    services: [
      { id: "install",   label: "New boiler installation", icon: "boiler" },
      { id: "repair",    label: "Boiler repair",           icon: "spanner" },
      { id: "service",   label: "Boiler service",          icon: "flame" },
      { id: "emergency", label: "Emergency plumbing",      icon: "drop" },
      { id: "heating",   label: "Central heating / radiators", icon: "radiator" },
      { id: "cp12",      label: "Landlord gas safety (CP12)", icon: "cert" },
      { id: "bathroom",  label: "Bathroom plumbing",       icon: "bath" },
    ],
    bedrooms: ["1", "2", "3", "4", "5+"],
    bathrooms: ["1", "2", "3+"],
    boilerTypes: [
      { id: "combi",   label: "Combi boiler" },
      { id: "system",  label: "System boiler" },
      { id: "regular", label: "Regular / heat-only boiler" },
      { id: "unsure",  label: "Not sure" },
      { id: "none",    label: "No boiler yet" },
    ],
    urgency: [
      { id: "emergency", label: "Emergency — now",     hint: "For urgent problems, calling is quickest" },
      { id: "today",     label: "Today" },
      { id: "week",      label: "Within a week" },
      { id: "flexible",  label: "Flexible / planning ahead" },
    ],
  },

  /* ---------- How it works ---------- */
  process: [
    { title: "Tell us what's wrong", text: "Call, WhatsApp or use the quick quote selector." },
    { title: "Get a fixed quote", text: "A clear price agreed before any work begins." },
    { title: "Pick a time that suits", text: "We book a convenient slot and keep you updated." },
    { title: "Job done, left tidy", text: "Work tested, explained and the area cleaned up." },
  ],

  /* ---------- Pricing guide (example prices) ---------- */
  pricing: {
    note: "Example prices for this template — fully customisable. Replace with your own prices or switch this section off.",
    plans: [
      {
        name: "Boiler Service",
        price: "£85",
        from: true,
        summary: "Annual service to keep your boiler safe and efficient.",
        included: ["Full visual inspection", "Flue gas analysis", "Burner and seals checked", "System pressure checked", "Service record completed"],
        cta: "Book a service",
        service: "service",
      },
      {
        name: "Landlord Gas Safety (CP12)",
        price: "£70",
        from: true,
        featured: true,
        summary: "Annual gas safety check and certificate for landlords.",
        included: ["Every gas appliance checked", "Flues and ventilation checked", "Safety devices tested", "CP12 certificate issued", "Expiry reminder before next year"],
        cta: "Book a CP12",
        service: "cp12",
      },
      {
        name: "Emergency Repair",
        price: "£95",
        from: true,
        summary: "Fast attendance for leaks, breakdowns and no heating.",
        included: ["Priority attendance", "Fault diagnosed on arrival", "Fixed price agreed before repair", "Make-safe included", "Advice to prevent repeat issues"],
        cta: "Get emergency help",
        service: "emergency",
      },
    ],
  },

  /* ---------- Reviews (example) ---------- */
  reviews: {
    note: "Example reviews for this template. Replace with genuine customer reviews and link to their source.",
    items: [
      { name: "Example customer, Blackpool", rating: 5, text: "Boiler stopped working on a cold evening and they talked me through it calmly, then fixed it the next morning. Clear price before starting." },
      { name: "Example landlord, Lytham", rating: 5, text: "Booked CP12 certificates for three properties. Easy to arrange, tidy engineers and the certificates arrived the same day." },
      { name: "Example customer, Poulton-le-Fylde", rating: 5, text: "New combi fitted in a day. They protected the floors, explained the controls and left everything spotless." },
    ],
  },

  /* ---------- Areas covered ---------- */
  areas: {
    intro: "We cover homes and businesses across the Fylde Coast and Lancashire, including:",
    towns: ["Blackpool", "Lytham", "St Annes", "Kirkham", "Wesham", "Freckleton", "Warton", "Poulton-le-Fylde", "Thornton-Cleveleys", "Fleetwood", "Preston", "Garstang", "Lancaster", "Morecambe"],
  },

  /* ---------- FAQs ---------- */
  faqs: [
    { q: "Do you charge a call-out fee?", a: "Our pricing is always explained before we start, so you know where you stand. Call us if you would like to check before booking." },
    { q: "Are you Gas Safe registered?", a: "Gas work should always be carried out by a Gas Safe registered engineer. You can check any engineer's registration on the Gas Safe Register website or by calling 0800 408 5500." },
    { q: "How quickly can you get to an emergency?", a: "For burst pipes, major leaks or no heating, call the emergency number and we will give you an honest arrival time based on where you are and current jobs." },
    { q: "What should I do if I smell gas?", a: "Open doors and windows, don't use electrical switches, turn off the gas at the meter if safe to do so, and call the National Gas Emergency Service on 0800 111 999 straight away." },
    { q: "How often should my boiler be serviced?", a: "Most manufacturers recommend a service once a year, and many warranties require annual servicing by a Gas Safe registered engineer." },
    { q: "Which areas do you cover?", a: "We cover the Fylde Coast and Lancashire, including Blackpool, Lytham, St Annes, Kirkham, Poulton-le-Fylde, Fleetwood, Preston and surrounding towns." },
  ],
};
