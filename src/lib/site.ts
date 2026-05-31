export const site = {
  name: "Empire NYC Plumbers",
  full: "Empire NYC Plumbers, Drain & Sewer Cleaning",
  phone: "(646) 349-6213",
  phoneHref: "tel:+16463496213",
  address: "537 W 150th St, New York, NY 10031",
  mapsHref: "https://maps.google.com/?q=537+W+150th+St+New+York+NY+10031",
  hours: "Open 24 Hours · 7 Days a Week",
  rating: "5.0",
  reviewCount: "47",
  tagline: "5-Star Drain & Sewer Specialists",
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "Service Area", href: "#areas" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export type Service = {
  title: string;
  desc: string;
  icon: string;
  img: string;
};

export const services: Service[] = [
  {
    title: "Drain Cleaning",
    desc: "Slow, clogged or backed-up drains cleared fast — sinks, tubs, toilets and floor drains, with lasting results.",
    icon: "Waves",
    img: "/images/drain.jpg",
  },
  {
    title: "Sewer Cleaning",
    desc: "Main sewer line blockages located and cleared, with camera inspection and hydro-jetting for a thorough fix.",
    icon: "Pipette",
    img: "/images/sewer.jpg",
  },
  {
    title: "Emergency Plumbing",
    desc: "Burst pipes, floods and sudden leaks handled around the clock — we're open 24 hours, every day.",
    icon: "Siren",
    img: "/images/water.jpg",
  },
  {
    title: "Pipe Repair",
    desc: "Broken, leaking and aging pipes repaired or replaced to code — done right the first time.",
    icon: "Wrench",
    img: "/images/pipes.jpg",
  },
  {
    title: "Water Heaters",
    desc: "Repair, replacement and installation of tank and tankless water heaters for dependable hot water.",
    icon: "Flame",
    img: "/images/tools.jpg",
  },
  {
    title: "Fixtures & Faucets",
    desc: "Faucets, sinks, toilets and bathroom fixtures installed and repaired with clean, professional workmanship.",
    icon: "ShowerHead",
    img: "/images/bath.jpg",
  },
];

export const reasons = [
  {
    title: "5.0 Stars · 47 Reviews",
    desc: "A perfect 5-star rating from dozens of NYC neighbors — earned one satisfied customer at a time.",
    icon: "Star",
  },
  {
    title: "Open 24 Hours",
    desc: "Around-the-clock availability, 7 days a week. When an emergency strikes, we're ready to respond.",
    icon: "Clock",
  },
  {
    title: "Drain & Sewer Experts",
    desc: "Specialists in the tough jobs — drain cleaning and sewer work that general plumbers often can't crack.",
    icon: "Pipette",
  },
  {
    title: "Honest, Upfront Pricing",
    desc: "Fair, transparent quotes before any work begins. No surprises — just dependable, quality service.",
    icon: "BadgeCheck",
  },
];

export const stats = [
  { value: "5.0", label: "Star Rating" },
  { value: "47", label: "5-Star Reviews" },
  { value: "24/7", label: "Always Open" },
  { value: "NYC", label: "Citywide Service" },
];

export const steps = [
  {
    step: "I",
    title: "Call Empire",
    desc: "Reach us anytime at (646) 349-6213 — a real person answers 24 hours a day, every day.",
  },
  {
    step: "II",
    title: "Fast Response",
    desc: "We dispatch a specialist to you quickly, fully equipped for drain, sewer and plumbing work.",
  },
  {
    step: "III",
    title: "Upfront Quote",
    desc: "We diagnose the issue and give you a clear, honest price before any work begins.",
  },
  {
    step: "IV",
    title: "Done Right",
    desc: "Thorough, professional work — and a camera check on sewer jobs to confirm the fix holds.",
  },
];

export const testimonials = [
  {
    name: "Marcus W.",
    area: "Hamilton Heights",
    text: "Main sewer line backed up into the basement. Empire came out the same night, cleared it, and ran a camera to show me it was fully clear. Professional and fairly priced. 5 stars, easily.",
  },
  {
    name: "Yolanda B.",
    area: "Harlem, NYC",
    text: "Best plumbing experience I've had in the city. They explained everything, the price was honest, and the drain has been perfect since. Empire is the only plumber I'll call now.",
  },
  {
    name: "Steven R.",
    area: "Washington Heights",
    text: "Called at 2 AM for a burst pipe and they actually picked up and showed up fast. Calm, skilled, and cleaned up after. You can see why they're rated 5.0.",
  },
];

export const areas = [
  "Hamilton Heights",
  "West Harlem",
  "Central Harlem",
  "Washington Heights",
  "Morningside Heights",
  "Manhattanville",
  "Upper West Side",
  "Inwood",
  "Sugar Hill",
  "Manhattan",
  "The Bronx",
  "All NYC",
];

export const faqs = [
  {
    q: "Are you really open 24 hours?",
    a: "Yes. Empire NYC Plumbers is open 24 hours a day, 7 days a week. Call (646) 349-6213 anytime — including nights, weekends and holidays — and a real person will be ready to help.",
  },
  {
    q: "Do you specialize in drains and sewers?",
    a: "We do. Drain cleaning and sewer service are our specialty — including camera inspection and hydro-jetting for the tough blockages that general plumbers often struggle with. We also handle full-service plumbing.",
  },
  {
    q: "How fast can you reach me?",
    a: "We're based at 537 W 150th St in Hamilton Heights and respond quickly across Harlem and Manhattan. Emergencies get top priority for the fastest possible dispatch.",
  },
  {
    q: "What areas do you serve?",
    a: "All of Harlem and upper Manhattan — Hamilton Heights, West and Central Harlem, Washington Heights, Morningside Heights and more — plus the wider NYC area.",
  },
  {
    q: "Why are you rated 5.0 stars?",
    a: "Because we treat every job like it matters — honest pricing, skilled work, prompt arrival and a thorough finish. Our 47 five-star reviews come from neighbors who'd call us again.",
  },
];
