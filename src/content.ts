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

// On the homepage every "Request a Quote" jumps to the on-page quote form.
export const quoteLink = "#quote";
export const contactPage = u("/contact");
export const tagline = "Top-Tier Moving. Driven with Heart.™";

export type NavLink = { label: string; href: string };

export const services: (NavLink & { blurb: string; icon: string })[] = [
  { icon: "home", label: "Residential Moving", href: "/residential-moving", blurb: "Single-family homes in the Valley, from first starter home to luxury estate, packed, protected and placed." },
  { icon: "building", label: "Apartment Moving", href: "/contact", blurb: "Apartments, condos and townhomes: elevators, stairs, loading zones and move-in windows handled." },
  { icon: "pin", label: "Local Moving", href: "/local-moving", blurb: "Local movers for moves across town or across the Valley." },
  { icon: "truck", label: "Long-Distance Moving", href: "/long-distance-moving", blurb: "Interstate moves out of Arizona under our own USDOT authority." },
  { icon: "building", label: "Commercial Moving", href: "/commercial-moving-services", blurb: "Office and business moves scheduled around your hours." },
  { icon: "gem", label: "White Glove Moving", href: "/white-glove-moving-service", blurb: "Extra wrapping and careful handling for art, antiques and high-value pieces." },
  { icon: "heart", label: "Senior Moving", href: "/senior-moving-services-az", blurb: "Downsizing, assisted-living and senior moves at a patient pace." },
  { icon: "medal", label: "Military Moving", href: "/military-movers", blurb: "Dependable moving for military families." },
  { icon: "shield", label: "First Responder Moving", href: "/first-responder-movers", blurb: "Dependable moving for first responder families." },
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
  // H1 carries the local search terms; the brand promise sits right under it.
  h1Main: "Top Rated Movers Serving the Greater Phoenix Area",
  h1Sub: "Local & Long-Distance Moving for Homes, Apartments & Businesses",
  promise: "Zero Stress. 100% Trust.",
  lede: "We’re a family-owned moving company based in Mesa, serving Phoenix, Scottsdale, the East Valley from Gilbert to Queen Creek, and the West Valley, including Peoria and Goodyear.",
  reviews: { label: "255+ five-star Google reviews", href: "https://www.google.com/maps?cid=4899447267962547978" },
  trust: ["Family-owned in Mesa", "Licensed & insured · USDOT 4250923", "Local & long-distance", "Open 24/7"],
};

export const turningPoint = {
  title: "Whatever brings you to your next address, we'll get you there.",
  body: "A bigger house in Gilbert, a first apartment in Tempe, a parent downsizing in Mesa, an office relocating in Phoenix. We plan the move around your timeline and your belongings, and we know what a move means for the people making it. Pick the move that sounds like yours.",
  moments: [
    { icon: "home", title: "A growing family", text: "Residential moving for homes of every size.", href: "/residential-moving" },
    { icon: "gem", title: "A treasured home", text: "White-glove moving for art, antiques and fine furniture.", href: "/white-glove-moving-service" },
    { icon: "truck", title: "A new job out of state", text: "Long-distance and interstate moving from Phoenix.", href: "/long-distance-moving" },
    { icon: "heart", title: "A parent's next season", text: "Senior moving and downsizing help, at a patient pace.", href: "/senior-moving-services-az" },
    { icon: "building", title: "A business on the move", text: "Commercial and office moving with minimal downtime.", href: "/commercial-moving-services" },
    { icon: "medal", title: "Those who serve", text: "Moving help for military and first responder families.", href: "/military-movers" },
  ],
  value: "Our Purpose",
  standard: "We handle the physical move with excellence while honoring the emotional weight behind it.",
};

export const whyMullins = {
  title: "Trusted movers who show up on time and treat your home like theirs.",
  body: "Every Mullins crew arrives uniformed, trained and on time. You get a written plan, a set arrival window and one person to call with questions.",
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
  body: "Floors, doorways and banisters are covered before the first box moves. Furniture is blanket-wrapped and shrink-wrapped, fragile items are padded, and the truck is loaded so nothing shifts on the road.",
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
  body: "Here's exactly what happens from your first call to the day after you've settled in, so you always know what's next.",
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
  body: "We hire for character first and train the rest. Every Mullins mover can grow from crew member to lead, manager and leader, so the people in your home are people we'd trust anywhere.",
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
  title: "Moving services for every kind of move.",
  body: "Full or partial packing, unpacking, and safe, piano and artwork moving are available with any of these services.",
  value: "Inclusiveness",
  standard: "Apartment, mansion or office, every home gets the same care.",
};

export const valley = {
  title: "Rooted in Mesa. Moving the whole Valley.",
  body: "Our home base is Mesa, and most of our moves are in the East Valley. We also move families and businesses every week in Phoenix, Scottsdale and the West Valley. Find your city below.",
  longDistance: { label: "Moving out of Arizona? Explore long-distance moving", href: "/long-distance-moving" },
  cta: { label: "See Every Area We Serve", href: "/service-areas" },
  value: "Community",
  standard: "We treat every client like a neighbor, not a transaction.",
};

export const proof = {
  title: "Why Arizona families call us again.",
  body: "Read what Valley families and businesses say about their move with Mullins.",
  stats: [
    { value: "255+", label: "Five-star reviews from Mullins clients" },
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
  title: "Get your free moving quote.",
  body: "Tell us where you're moving from and to, and we'll get back to you with a clear, upfront quote.",
  ethos: "Mullins Moving exists to move people forward. We're here to protect your peace of mind, grow leaders on our crews, and leave every person and place better than we found it.",
};

export const reviewsSection = {
  title: "Stories worth moving.",
  body: "Over 255 five-star reviews from Mullins clients. Here are a few of them.",
  googleMapsUrl: "https://www.google.com/maps?cid=4899447267962547978",
  value: "Honoring the Moment",
  standard: "New baby, new job, loss or a fresh start, we treat every move with respect and sensitivity.",
};

/* Real Mullins job photos (client-supplied). */
export const specialtyPhotos = [
  { src: "/images/mullins-piano-wrap-800.webp", caption: "Pianos, padded and strapped", alt: "Mullins mover strapping a moving blanket around a piano in an Arizona home" },
  { src: "/images/mullins-safe-move-800.webp", caption: "Gun safes, on floor protection", alt: "Two Mullins movers tilting a large gun safe onto a hand truck over protective floor runners" },
  { src: "/images/mullins-loading-ramp-800.webp", caption: "Furniture wrapped before it leaves the house", alt: "Mullins mover rolling blanket-wrapped furniture up the ramp into the Mullins truck" },
];

export const crewPortraits = [
  { src: "/images/mullins-crew-portrait-1-640.webp", alt: "Smiling Mullins Moving crew member in a Mullins cap and shirt" },
  { src: "/images/mullins-crew-portrait-2-640.webp", alt: "Mullins Moving crew member in a Mullins cap and branded shirt" },
  { src: "/images/mullins-crew-portrait-3-640.webp", alt: "Smiling Mullins Moving team member in a branded shirt" },
];

export const givingBack = {
  src: "/images/mullins-giving-back-960.webp",
  alt: "Mullins Moving crew unloading donated supplies from the Mullins truck with community volunteers",
  caption: "Our crew and truck helping with a local donation drive.",
};
