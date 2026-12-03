// All homepage copy and links live here so the Wix rebuild can copy them verbatim.
// Sources: live mullins-moving.com homepage (Dec 2026), Mullins Moving Company Ethos,
// Site Story & Local SEO Playbook, and the 2026 Style Guide.

export const site = "https://www.mullins-moving.com";
export const u = (path: string) => (path.startsWith("http") ? path : site + path);

export const nap = {
  name: "Mullins Moving",
  street: "2266 South Dobson Rd, Suite 246",
  city: "Mesa",
  region: "AZ",
  zip: "85202",
  phoneLabel: "480-408-7444",
  phoneLink: "tel:+14804087444",
  email: "info@mullins-moving.com",
  hours: "Open 24/7, Monday–Sunday",
  usdot: "4250923",
  mc: "1647731",
};

export const quoteLink = u("/contact");
export const tagline = "Top-Tier Moving. Driven with Heart.™";

export type NavLink = { label: string; href: string };

export const services: (NavLink & { blurb: string; icon: string })[] = [
  { icon: "home", label: "Residential Moving", href: "/residential-moving", blurb: "Single-family homes in the Valley, from first starter home to luxury estate, packed, protected and placed." },
  { icon: "building", label: "Apartment Moving", href: "/contact", blurb: "Apartments, condos and townhomes: elevators, stairs, loading zones and move-in windows handled." },
  { icon: "pin", label: "Local Moving", href: "/local-moving", blurb: "Across town or across the Valley, on time and organized." },
  { icon: "truck", label: "Long-Distance Moving", href: "/long-distance-moving", blurb: "Interstate moves under our own USDOT authority." },
  { icon: "building", label: "Commercial Moving", href: "/commercial-moving-services", blurb: "Office moves scheduled to keep downtime to a minimum." },
  { icon: "gem", label: "White Glove Moving", href: "/white-glove-moving-service", blurb: "Artwork, antiques and high-value pieces, handled like our own." },
  { icon: "heart", label: "Senior Moving", href: "/senior-moving-services-az", blurb: "Patient, respectful help for a parent's next season." },
  { icon: "medal", label: "Military Moving", href: "/military-movers", blurb: "Flexible, dependable moves for the people who serve." },
  { icon: "shield", label: "First Responder Moving", href: "/first-responder-movers", blurb: "Thank-you-level care for those who show up for us." },
];

export const navCities: NavLink[] = [
  ["Mesa", "mesa"], ["Gilbert", "gilbert"], ["Chandler", "chandler"], ["Queen Creek", "queen-creek"],
  ["San Tan Valley", "san-tan-valley"], ["Apache Junction", "apache-junction"], ["Ahwatukee", "ahwatukee"],
  ["Tempe", "tempe"], ["Scottsdale", "scottsdale"], ["Paradise Valley", "paradise-valley"],
  ["Fountain Hills", "fountain-hills"], ["Phoenix", "phoenix"], ["Glendale", "glendale"],
  ["Peoria", "peoria"], ["Surprise", "surprise"], ["Goodyear", "goodyear"],
].map(([label, slug]) => ({ label, href: `/moving-company-${slug}-arizona` }));

const northPhx = "/north-phoenix-az-anthem-peoria";
const westPhx = "/move-to-west-phoenix-az";

// Phoenix, East Valley and West Valley are listed separately, per Derek. East Valley first (priority market).
export const cityGroups: { title: string; cities: NavLink[] }[] = [
  {
    title: "East Valley",
    cities: navCities.filter((c) => ["Mesa", "Gilbert", "Chandler", "Queen Creek", "San Tan Valley", "Apache Junction", "Ahwatukee", "Tempe"].includes(c.label)),
  },
  {
    title: "Phoenix",
    cities: [
      ...navCities.filter((c) => c.label === "Phoenix"),
      { label: "North Phoenix", href: northPhx },
      { label: "West Phoenix", href: westPhx },
      { label: "Anthem", href: northPhx },
    ],
  },
  {
    title: "West Valley",
    cities: [
      ...navCities.filter((c) => ["Glendale", "Peoria", "Surprise", "Goodyear"].includes(c.label)),
      { label: "Avondale", href: westPhx },
      { label: "Litchfield Park", href: westPhx },
    ],
  },
  {
    title: "Scottsdale & Northeast Valley",
    cities: navCities.filter((c) => ["Scottsdale", "Paradise Valley", "Fountain Hills"].includes(c.label)).concat([
      { label: "Carefree", href: northPhx },
    ]),
  },
];

export const resources: NavLink[] = [
  { label: "Moving FAQs", href: "/faq" },
  { label: "Moving Insurance Options", href: "/moving-insurance-options" },
  { label: "Moving Discounts", href: "/discounts" },
  { label: "The Arizona Moving Journal", href: "/blog" },
  { label: "All Moving Resources", href: "/moving-resources" },
];

export const reviewsLinks: NavLink[] = [
  { label: "Reviews & Stories", href: "/reviews-stories" },
  { label: "Client Reviews", href: "/client-reviews" },
];

export const movingGuidePdf = "/_files/ugd/41b0fe_b1a2c5f0c4104a10b09110ad7c79c119.pdf";

export const social = [
  { label: "Instagram", href: "https://www.instagram.com/mullinsmoving" },
  { label: "Facebook", href: "https://www.facebook.com/share/vvnqc7uWa4uMpnGa/?mibextid=LQQJ4d" },
  { label: "YouTube", href: "https://www.youtube.com/@MullinsMoving-oz1zg" },
  { label: "Yelp", href: "https://www.yelp.com/biz/mullins-moving-phoenix" },
];

export const badges = [
  { label: "BBB Accredited Business", href: "https://www.bbb.org/us/az/mesa/profile/moving-and-storage-companies/mullins-moving-1126-1000150986/#bbbonlineclick" },
  { label: "Arizona Moving Association Member", href: "" },
  { label: "Reviewed on LocalMovers.com", href: "https://www.localmovers.com/mullins-moving" },
];

/* ---------- Homepage sections. Each one is driven by a line from the ethos. ---------- */

export const hero = {
  eyebrow: tagline,
  h1Kicker: "Phoenix & East Valley Movers",
  h1Display: "Zero Stress. 100% Trust.",
  lede: "Premium movers for Arizona homes and businesses. Careful protection, clear communication and transparent pricing, from a family-owned crew based in Mesa.",
  trust: ["5-Star Rated", "Family-Owned in Mesa", "Licensed & Insured · USDOT 4250923", "Open 24/7"],
  ethos: "We move people forward.",
};

export const turningPoint = {
  title: "Moving isn't about boxes. It's about what comes next.",
  body: "A new job, a new baby, a new school, a fresh start after a hard season. Every move is a turning point. Mullins Moving is a heart-centered Phoenix moving company that handles the physical move with excellence and honors what it means to you, across Phoenix, Scottsdale, Chandler, Gilbert, Mesa, Tempe, Paradise Valley and the rest of Arizona.",
  moments: [
    { icon: "home", title: "A growing family", text: "More room, a new school, a home that fits.", href: "/residential-moving" },
    { icon: "gem", title: "A treasured home", text: "Art, antiques and finishes that deserve white-glove care.", href: "/white-glove-moving-service" },
    { icon: "truck", title: "A new job out of state", text: "Interstate moves, planned and on schedule.", href: "/long-distance-moving" },
    { icon: "heart", title: "A parent's next season", text: "Downsizing with patience and dignity.", href: "/senior-moving-services-az" },
    { icon: "building", title: "A business on the move", text: "Office relocations that keep you working.", href: "/commercial-moving-services" },
    { icon: "medal", title: "Those who serve", text: "Military and first responder families.", href: "/military-movers" },
  ],
  value: "Our Purpose",
  standard: "We handle the physical move with excellence while honoring the emotional weight behind it.",
};

export const whyMullins = {
  title: "Trusted movers. Punctual crews. Zero stress.",
  body: "Our crews arrive on time, in uniform, and treat your belongings like their own. Every move gets a tailored plan, so you can stop worrying about the day and start looking forward to what comes after it.",
  pillars: [
    {
      icon: "people",
      title: "Trained, Professional Staff",
      items: [
        { name: "Skilled Movers", text: "Careful handling of valuable and fragile items, every time." },
        { name: "Uniformed & Courteous", text: "A refined, trustworthy presence in your home." },
      ],
    },
    {
      icon: "heart",
      title: "Heart-Centered Services",
      items: [
        { name: "Tailored Solutions", text: "Full-service moving, labor-only help or professional packing, built around you." },
        { name: "Specialized Handling", text: "Antiques, valuable furniture, pianos, safes and delicate electronics." },
      ],
    },
    {
      icon: "shield",
      title: "Transparent Pricing",
      items: [
        { name: "Clear Costs", text: "Every cost and fee outlined upfront, before move day." },
        { name: "White-Glove Packages", text: "Flat-rate options for high-value homes and pieces." },
      ],
    },
  ],
  cta: { label: "Request a Quote", href: "/contact" },
  value: "Kindness",
  standard: "We move with heart. No one gets treated like a problem.",
};

export const protection = {
  title: "Professional. Comprehensive. Personal.",
  body: "Our pride is in how we protect what matters most: your belongings, your home and your time.",
  items: [
    {
      icon: "box",
      title: "Careful Handling & Protection",
      text: "Premium packing materials, blanket and shrink wrapping, padding for fragile items, floor and doorway protection, and organized loading that keeps everything secure.",
    },
    {
      icon: "shield",
      title: "Valuation Protection",
      text: "Several levels of valuation coverage, matched to your move, for peace of mind about loss or damage.",
      link: { label: "Compare protection options", href: "/moving-insurance-options" },
    },
    {
      icon: "chat",
      title: "Clear & Responsive Communication",
      text: "One dedicated point of contact and steady updates from your first quote through final placement.",
    },
  ],
  value: "Our Promise to Clients",
  standard: "We protect their belongings and their time.",
};

export const journey = {
  title: "Your move, step by step.",
  body: "No guesswork, no pressure. Here's exactly what happens from your first call to the day after you've settled in.",
  steps: [
    { title: "Initial Contact", text: "Call, text or request a quote online. We answer 24/7." },
    { title: "Gather Move Details", text: "Your home, your timeline, stairs, elevators, HOA rules and the pieces that matter most." },
    { title: "Clear Quote", text: "Priced on crew size, access, carry distance and packing needs. Your rate stays fixed during the job." },
    { title: "Book Your Date", text: "Two to four weeks ahead is ideal, especially for weekends and peak season. Last-minute moves are confirmed case by case." },
    { title: "Pre-Move Check-In", text: "Your point of contact confirms the crew, arrival window and every detail." },
    { title: "Move Day", text: "Uniformed crews arrive on time, protect floors and doorways, wrap and load with care." },
    { title: "Delivery & Walkthrough", text: "Everything placed where you want it, with a final walkthrough before we leave." },
    { title: "Follow-Up", text: "We check in after every move, because how you feel afterward matters." },
  ],
  value: "Empowerment",
  standard: "We educate, explain and give you choices, never pressure.",
};

export const crew = {
  title: "Movers who become leaders.",
  body: "We hire for character first. Strength we can train. Every Mullins mover has a path to grow, and every job is a chance to build skill, character and a future.",
  ladder: ["Crew", "Lead", "Manager", "Leader"],
  question: "Would I trust this person alone in a client's home with no one watching?",
  values: [
    { name: "Community", standard: "Leave people and places better than we found them." },
    { name: "Development", standard: "Every job is an opportunity to develop skill, build character and create your future." },
    { name: "Empowerment", standard: "If it moves people forward and aligns with our values, step up and do it." },
    { name: "Inclusiveness", standard: "Everyone gets dignity. No exceptions." },
    { name: "Kindness", standard: "Soft heart. Strong standards." },
  ],
  cta: { label: "Meet the Team Behind Mullins", href: "/about" },
  value: "Development",
  standard: "We grow people, not just revenue.",
};

export const servicesSection = {
  title: "Local and long-distance. Residential and commercial.",
  body: "Full and partial packing, unpacking, and specialty handling for safes, pianos and artwork come with every service.",
  value: "Inclusiveness",
  standard: "Apartment, mansion or office, every home gets the same care.",
};

export const valley = {
  title: "Rooted in Mesa. Moving the whole Valley.",
  body: "Proudly serving metro Phoenix, Maricopa County and communities across Arizona. Choose your city to see how we move people forward there.",
  longDistance: { label: "Moving out of Arizona? Explore long-distance moving", href: "/long-distance-moving" },
  cta: { label: "See Every Area We Serve", href: "/service-areas" },
  value: "Community",
  standard: "We treat every client like a neighbor, not a transaction.",
};

export const proof = {
  title: "Why Arizona families call us again.",
  body: "Families and businesses across the Valley trust Mullins with their homes, their offices and their biggest days. Read their stories in their own words.",
  stats: [
    { value: "5★", label: "Rated by our clients" },
    { value: "24/7", label: "Answering when you need us" },
    { value: "DOT", label: `Licensed interstate mover · MC ${nap.mc}` },
  ],
  value: "Our Litmus Test",
  standard: "When this move is done, you should feel lighter and more supported than when you called us.",
};

export const faqs = {
  title: "Answers before you ask.",
  items: [
    { q: "Do you handle long-distance moves?", a: "Yes. Mullins Moving holds USDOT authority for interstate moves (USDOT 4250923, MC 1647731), so we can move you out of Arizona as carefully as we move you across town." },
    { q: "Do you offer packing services?", a: "Yes. We offer full and partial packing, plus unpacking at your new home, using premium materials and fragile-item padding." },
    { q: "Can you move specialty items?", a: "Yes, including safes, pianos and artwork. Our white-glove service is built for high-value and delicate pieces." },
    { q: "How far ahead should I book?", a: "Two to four weeks ahead is ideal, especially for weekends and peak season. Last-minute requests are confirmed case by case, so call us either way." },
    { q: "Do you handle commercial and office moves?", a: "Yes. We schedule commercial moves to reduce downtime, so your team can get back to work quickly." },
  ],
  cta: { label: "See All Moving FAQs", href: "/faq" },
  value: "Clear Communication",
  standard: "We communicate clearly before, during and after the move.",
};

export const journal = {
  title: "Plan your move like a pro.",
  posts: [
    { kicker: "Settling In", title: "Your Complete Post-Move Playbook: How to Unpack, Organize, and Settle In Fast", href: "/post/your-complete-post-move-playbook-how-to-unpack-organize-and-settle-in-fast" },
    { kicker: "Living in Arizona", title: "After the Move: Your Fun Guide to Living in Gilbert, AZ", href: "/post/living-in-gilbert-az-family-guide" },
    { kicker: "Beyond Arizona", title: "International Moving: Moving and Storage Services in Phoenix", href: "/post/international-moving-moving-and-storage-services-in-phoenix" },
  ],
  cta: { label: "Explore the Arizona Moving Journal", href: "/blog" },
  value: "Our Vision",
  standard: "A world where people move with purpose, not just with stuff.",
};

export const finale = {
  title: "Ready for a smooth move?",
  body: "Tell us where you're headed and what matters most. We'll take it from there.",
  ethos: "Mullins Moving exists to move people forward. We're here to protect your peace of mind, grow leaders on our crews, and leave every person and place better than we found it.",
};

export const reviewsSection = {
  title: "Stories worth moving.",
  body: "Real words from families and businesses who moved with Mullins, pulled from our Google reviews.",
  googleMapsUrl: "https://www.google.com/maps?cid=4899447267962547978",
  value: "Honoring the Moment",
  standard: "New baby, new job, loss or a fresh start, we treat every move with respect and sensitivity.",
};
