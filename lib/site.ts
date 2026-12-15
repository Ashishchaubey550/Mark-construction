export const site = {
  name: "Mark Construction and Interiors",
  short: "Mark",
  tagline: "Crafting spaces that inspire",
  city: "Hyderabad, Telangana",
  phone: "+91 89194 48794",
  phoneHref: "tel:+918919448794",
  // TODO: confirm with client – their current site labels WhatsApp but gives no number; assumed same as phone.
  whatsapp: "918919448794",
  email: "markconstroctionandinteriors@gmail.com",
  instagram: "markconstructionandinteriors",
  // Uses the Vercel production URL automatically; set NEXT_PUBLIC_SITE_URL once the client has a domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
};

export const waLink = (text = "Hi Mark Construction and Interiors, I'd like to discuss a project.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    no: "01",
    title: "Modular Kitchens & Wardrobes",
    body: "Custom-built designs in BWP ply with premium laminates and soft-closing accessories — made to fit the way you cook, store and live.",
    tags: ["BWP ply", "Laminates & acrylic", "Soft-close hardware"],
    image: "/images/kitchen-1.jpg",
  },
  {
    no: "02",
    title: "False Ceiling & Lighting",
    body: "Designer ceilings paired with modern lighting — cove, profile and pendant — that quietly change the mood of every room.",
    tags: ["Gypsum & POP", "Cove lighting", "Profile lights"],
    image: "/images/bedroom-2.jpg",
  },
  {
    no: "03",
    title: "Turnkey Interiors",
    body: "End-to-end interior execution, from the first concept to the day we hand you the keys. One team, one point of contact.",
    tags: ["Concept to keys", "3D visualisation", "Site execution"],
    image: "/images/living-dining.jpg",
  },
  {
    no: "04",
    title: "Construction",
    body: "Residential and commercial construction carried through from structure to finish, with the same care we bring to our interiors.",
    tags: ["Residential", "Commercial", "Renovation"],
    image: "/images/terrace-1.jpg",
  },
];

export const projects = [
  { title: "Master Bedroom", type: "Residential · Interiors", image: "/images/bedroom-1.jpg" },
  { title: "Modular Kitchen", type: "Residential · Kitchen", image: "/images/kitchen-1.jpg" },
  { title: "Rooftop Lounge", type: "Residential · Outdoor", image: "/images/terrace-2.jpg" },
  { title: "Heritage Living", type: "Residential · Living", image: "/images/heritage-living.jpg" },
  { title: "Living & Dining", type: "Residential · Turnkey", image: "/images/living-dining.jpg" },
  { title: "Guest Bedroom", type: "Residential · Interiors", image: "/images/bedroom-2.jpg" },
  { title: "U-Shaped Kitchen", type: "Residential · Kitchen", image: "/images/kitchen-2.jpg" },
];

export const steps = [
  {
    no: "01",
    title: "Consult",
    body: "We visit your space, listen closely and understand how you want to live or work in it — budget and timelines included.",
    image: "/images/sofa.jpg",
  },
  {
    no: "02",
    title: "Design",
    body: "Floor plans, material palettes and photo-real 3D views, so you see every room before a single board is cut.",
    image: "/images/floor-plan.jpg",
  },
  {
    no: "03",
    title: "Build",
    body: "Our own team executes on site with quality checks at every stage — carpentry, ceilings, lighting and finishes.",
    image: "/images/kitchen-3.jpg",
  },
  {
    no: "04",
    title: "Handover",
    body: "A finished, cleaned and styled space, delivered on time. You walk in; we hand you the keys.",
    image: "/images/living-1.jpg",
  },
];

export const gallery = [
  { src: "/images/bedroom-1.jpg", alt: "Master bedroom with sliding wardrobe and cove ceiling", w: 1365, h: 886 },
  { src: "/images/kitchen-2.jpg", alt: "U-shaped modular kitchen in grey gloss", w: 1320, h: 857 },
  { src: "/images/living-2.jpg", alt: "Living room with jaali partition", w: 934, h: 1280 },
  { src: "/images/terrace-3.jpg", alt: "Rooftop pergola lounge at dusk", w: 1600, h: 884 },
  { src: "/images/heritage-living.jpg", alt: "Heritage-style living room with brass accents", w: 960, h: 960 },
  { src: "/images/sofa.jpg", alt: "Curved boucle sofa in a calm lounge corner", w: 736, h: 736 },
  { src: "/images/living-dining.jpg", alt: "Open living and dining with marble island", w: 1500, h: 974 },
  { src: "/images/false-ceiling.jpg", alt: "False ceiling with linear profile lights", w: 736, h: 342 },
  { src: "/images/living-1.jpg", alt: "Living room with feature art wall", w: 934, h: 1280 },
  { src: "/images/terrace-1.jpg", alt: "Landscaped rooftop with stepping stones", w: 1505, h: 977 },
  { src: "/images/tv-unit.jpg", alt: "Marble-finish TV unit with display cabinet", w: 1230, h: 591 },
  { src: "/images/kitchen-1.jpg", alt: "Tall-unit modular kitchen with built-in ovens", w: 1272, h: 1001 },
  { src: "/images/bedroom-2.jpg", alt: "Bedroom with fluted wood headboard wall", w: 1500, h: 974 },
];
