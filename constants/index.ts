import type {
  NavLink,
  Product,
  GalleryImage,
  Testimonial,
  ProcessStep,
  StatItem,
  FooterLinkGroup,
} from "@/types";

export const SITE_NAME = "Coffee Bar";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Products", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#story" },
  { label: "Contact", href: "#contact" },
];

function unsplash(id: string, w = 1200, q = 80) {
  return `https://images.unsplash.com/photo-${id}?q=${q}&w=${w}&auto=format&fit=crop`;
}

export const IMAGES = {
  heroCup: unsplash("1495474472287-4d71bcdd2085", 1600),
  heroMoody: unsplash("1512568400610-62da28bc8a13", 1800),
  beansScatter: unsplash("1447933601403-0c6688de566e", 1200),
  beansPileClose: unsplash("1509042239860-f550ce710b93", 1200),
  latteTop: unsplash("1442512595331-e89e73853f31", 1200),
  espressoMachine: unsplash("1497935586351-b67a49e012bf", 1200),
  cafeInterior: unsplash("1481833761820-0509d3217039", 1400),
  beansTopPile: unsplash("1498804103079-a6351b050096", 1200),
  cupTopDown: unsplash("1461023058943-07fcbe16d735", 1200),
  cafeCounter: unsplash("1544787219-7f47ccb76574", 1400),
  baristaPour: unsplash("1559056199-641a0ac8b55e", 1200),
  latteHeart: unsplash("1517705008128-361805f42e86", 1200),
  beansScoop: unsplash("1541167760496-1628856ab772", 1200),
  cupWindowLight: unsplash("1506372023823-741c83b836fe", 1200),
  cupSteamMoody: unsplash("1522992319-0365e5f11656", 1400),
  productBagDark: unsplash("1610889556528-9a770e32642f", 1200),
  cafePeople: unsplash("1524350876685-274059332603", 1400),
  roastery: unsplash("1600093463592-8e36ae95ef56", 1200),
  extra1: unsplash("1600271886742-f049cd451bba", 1200),
  extra2: unsplash("1576092768241-dec231879fc3", 1200),
  extra3: unsplash("1521302080334-4bebac2763a6", 1200),
};

const avatar = (id: string) => unsplash(id, 200);

export const PRODUCTS: Product[] = [
  {
    id: "midnight-reserve",
    name: "Midnight Reserve",
    category: "Dark Roast",
    price: 28,
    rating: 4.9,
    image: IMAGES.productBagDark,
    description: "Deep, smoky notes of cacao and charred oak.",
    origin: "Sumatra",
  },
  {
    id: "amber-ethiopia",
    name: "Amber Ethiopia",
    category: "Light Roast",
    price: 32,
    rating: 4.8,
    image: IMAGES.beansScatter,
    description: "Bright florals with a jasmine and bergamot finish.",
    origin: "Yirgacheffe",
  },
  {
    id: "caramel-noir",
    name: "Caramel Noir",
    category: "Medium Roast",
    price: 26,
    rating: 4.9,
    image: IMAGES.beansPileClose,
    description: "Silky caramel body layered with toasted hazelnut.",
    origin: "Colombia",
  },
  {
    id: "gold-cascara",
    name: "Gold Cascara",
    category: "Specialty",
    price: 34,
    rating: 5.0,
    image: IMAGES.beansTopPile,
    description: "Rare cherry-tea infused cascara, subtly sweet.",
    origin: "Costa Rica",
  },
  {
    id: "velvet-mocha",
    name: "Velvet Mocha",
    category: "Blend",
    price: 24,
    rating: 4.7,
    image: IMAGES.extra1,
    description: "House blend of cacao nibs and dark cherry.",
    origin: "Guatemala",
  },
  {
    id: "single-origin-kenya",
    name: "Kenya AA",
    category: "Light Roast",
    price: 30,
    rating: 4.8,
    image: IMAGES.extra2,
    description: "Vivid blackcurrant acidity, a wine-like structure.",
    origin: "Kenya",
  },
  {
    id: "royal-espresso",
    name: "Royal Espresso",
    category: "Espresso",
    price: 29,
    rating: 4.9,
    image: IMAGES.extra3,
    description: "Dense crema, notes of dark chocolate and spice.",
    origin: "Brazil",
  },
  {
    id: "obsidian-cold-brew",
    name: "Obsidian Cold Brew",
    category: "Cold Brew",
    price: 22,
    rating: 4.6,
    image: IMAGES.beansScoop,
    description: "Slow-steeped eighteen hours for a smooth finish.",
    origin: "Honduras",
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: "g1", src: IMAGES.latteTop, alt: "Latte art top view", category: "Latte Art", size: "lg" },
  { id: "g2", src: IMAGES.beansScatter, alt: "Roasted beans", category: "Beans", size: "sm" },
  { id: "g3", src: IMAGES.cafeInterior, alt: "Cafe interior", category: "Interior", size: "tall" },
  { id: "g4", src: IMAGES.baristaPour, alt: "Barista pouring latte art", category: "Barista", size: "wide" },
  { id: "g5", src: IMAGES.latteHeart, alt: "Latte art heart", category: "Latte Art", size: "sm" },
  { id: "g6", src: IMAGES.roastery, alt: "Roasting machine", category: "Roasting", size: "md" },
  { id: "g7", src: IMAGES.cafePeople, alt: "Customers enjoying coffee", category: "Customers", size: "wide" },
  { id: "g8", src: IMAGES.cupWindowLight, alt: "Coffee cup in window light", category: "Coffee Cups", size: "sm" },
  { id: "g9", src: IMAGES.cafeCounter, alt: "Cafe counter", category: "Interior", size: "md" },
  { id: "g10", src: IMAGES.beansScoop, alt: "Scooping coffee beans", category: "Beans", size: "tall" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Amelia Voss",
    role: "Food & Beverage Critic",
    avatar: avatar("1507003211169-0a1dd7228f2d"),
    quote:
      "Noir & Bean doesn't just serve coffee, it choreographs an experience. Every cup feels like a small ceremony.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Julian Marks",
    role: "Creative Director",
    avatar: avatar("1500648767791-00dcc994a43e"),
    quote:
      "The most considered coffee brand I've encountered. The Midnight Reserve is unlike anything on the market.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Sophie Laurent",
    role: "Sommelier",
    avatar: avatar("1544005313-94ddf0286df2"),
    quote:
      "Layered, precise, and endlessly elegant — this is what happens when craft meets obsession.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Daniel Osei",
    role: "Architect",
    avatar: avatar("1472099645785-5658abf4ff4e"),
    quote:
      "The space feels like a gallery and the coffee tastes like it was built with the same intention.",
    rating: 4.9,
  },
  {
    id: "t5",
    name: "Naomi Reyes",
    role: "Editor, Atelier Journal",
    avatar: avatar("1438761681033-6461ffad8d80"),
    quote:
      "A rare brand that treats coffee as craft rather than commodity. Every detail is deliberate.",
    rating: 5,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "farm",
    index: "01",
    title: "Farm",
    description:
      "Hand-selected cherries from micro-lot farms across three continents, picked at peak ripeness.",
    image: IMAGES.beansScoop,
  },
  {
    id: "roasting",
    index: "02",
    title: "Roasting",
    description:
      "Small-batch drum roasting, tracked to the second, to unlock each origin's signature profile.",
    image: IMAGES.roastery,
  },
  {
    id: "grinding",
    index: "03",
    title: "Grinding",
    description:
      "Precision-milled to order on burr grinders calibrated for every brew method we offer.",
    image: IMAGES.beansPileClose,
  },
  {
    id: "brewing",
    index: "04",
    title: "Brewing",
    description:
      "Water chemistry, temperature, and bloom time engineered for a clean, layered cup.",
    image: IMAGES.espressoMachine,
  },
  {
    id: "serving",
    index: "05",
    title: "Serving",
    description:
      "Plated with intention — from vessel to temperature — for a ritual, not just a routine.",
    image: IMAGES.baristaPour,
  },
];

export const STATS: StatItem[] = [
  { id: "s1", label: "Years of Craft", value: 26 },
  { id: "s2", label: "Micro-lot Farms", value: 48 },
  { id: "s3", label: "Cups Served Daily", value: 12000, suffix: "+" },
  { id: "s4", label: "Awards Won", value: 34 },
];

export const FOOTER_LINKS: FooterLinkGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "#home" },
      { label: "Our Story", href: "#story" },
      { label: "Gallery", href: "#gallery" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Dark Roast", href: "#products" },
      { label: "Light Roast", href: "#products" },
      { label: "Specialty Blends", href: "#products" },
      { label: "Subscriptions", href: "#products" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Shipping", href: "#" },
      { label: "Returns", href: "#" },
      { label: "FAQ", href: "#" },
      { label: "Wholesale", href: "#" },
    ],
  },
];

export const WORKING_HOURS = [
  { day: "Monday — Friday", hours: "7:00 AM – 9:00 PM" },
  { day: "Saturday", hours: "8:00 AM – 10:00 PM" },
  { day: "Sunday", hours: "8:00 AM – 6:00 PM" },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "Pinterest", href: "#" },
];
