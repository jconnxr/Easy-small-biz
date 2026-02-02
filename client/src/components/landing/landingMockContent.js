/**
 * Mock content for landing page template previews.
 * Realistic, AI-style copy; no lorem ipsum. Stock imagery via Unsplash.
 */

const HERO_IMAGE_BOOKING =
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80";
const HERO_IMAGE_PRODUCT =
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80";
const HERO_IMAGE_FOOD =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80";

export const LANDING_MOCK_BOOKING = {
  brand: {
    name: "Riverside Plumbing",
    logo: "",
  },
  hero: {
    headline: "Reliable Plumbing When You Need It",
    subtext:
      "We fix it right the first time. Same-day service for residential and commercial — licensed, insured, and trusted in the community.",
    cta: "Book an Appointment",
    imageUrl: HERO_IMAGE_BOOKING,
  },
  about: {
    title: "About Us",
    body:
      "Riverside Plumbing has been serving the area for over 15 years. We're a family-owned team of licensed technicians who take pride in clear communication, fair pricing, and quality work that lasts.",
  },
  whyUs: {
    title: "Why Choose Us",
    bullets: [
      "Licensed, bonded, and insured",
      "Same-day and emergency service available",
      "Upfront pricing — no surprise fees",
    ],
  },
  services: [
    "Drain cleaning & repair",
    "Water heater installation",
    "Pipe repair & repiping",
    "Fixture installation",
  ],
  process: [
    "Call or book online — we'll confirm within an hour",
    "We show up on time and assess the job",
    "You get a clear quote and we get to work",
  ],
  products: [],
  footer: {
    phone: "(555) 234-5678",
    address: "124 River Rd, Your City",
    email: "hello@riversideplumbing.example",
  },
};

export const LANDING_MOCK_PRODUCT = {
  brand: {
    name: "Oak & Ivy Shop",
    logo: "",
  },
  hero: {
    headline: "Handcrafted Goods for Everyday Life",
    subtext:
      "Thoughtfully made pieces for your home and wardrobe. Small batches, quality materials, and a focus on lasting design.",
    cta: "Shop the Collection",
    imageUrl: HERO_IMAGE_PRODUCT,
  },
  about: {
    title: "Our Story",
    body:
      "Oak & Ivy started in a small workshop with a simple idea: create durable, beautiful goods that don't cost the earth. We work with local makers and sustainable materials whenever possible.",
  },
  whyUs: {
    title: "Why Shop With Us",
    bullets: [
      "Small-batch production, not mass-made",
      "Sustainable and ethical sourcing",
      "Free shipping on orders over $50",
    ],
  },
  services: [],
  products: [
    { title: "Canvas Tote", description: "Heavy-duty natural canvas.", price: "$42" },
    { title: "Ceramic Mug", description: "Hand-thrown, dishwasher-safe.", price: "$28" },
    { title: "Wooden Cutting Board", description: "Solid maple, oil-finished.", price: "$56" },
  ],
  process: [
    "Browse the collection and add to cart",
    "We pack with care and ship within 2 business days",
    "Enjoy — and reach out if you need anything",
  ],
  footer: {
    phone: "(555) 345-6789",
    address: "456 Main St, Your City",
    email: "hello@oakandivy.example",
  },
};

export const LANDING_MOCK_FOOD = {
  brand: {
    name: "The Local Table",
    logo: "",
  },
  hero: {
    headline: "Fresh, Local, Made to Order",
    subtext:
      "Seasonal ingredients and a menu that changes with what's good. Dine in, take out, or order ahead for pickup.",
    cta: "View Menu",
    imageUrl: HERO_IMAGE_FOOD,
  },
  about: {
    title: "About Us",
    body:
      "The Local Table is a neighborhood spot where we focus on simple, honest food. We source from nearby farms when we can and keep the menu approachable and satisfying.",
  },
  whyUs: {
    title: "Why Dine With Us",
    bullets: [
      "Rotating menu based on what's in season",
      "Comfortable, casual atmosphere",
      "Takeout and pickup always available",
    ],
  },
  services: [],
  products: [
    { name: "House Salad", description: "Greens, seasonal veggies, house vinaigrette.", price: "$12" },
    { name: "Daily Soup", description: "Chef's choice, made fresh.", price: "$8" },
    { name: "Grilled Catch", description: "Today's catch, sides included.", price: "$24" },
  ],
  process: [
    "Order online for pickup or reserve a table",
    "We prep with care and have it ready when you are",
    "Enjoy at home or in our dining room",
  ],
  footer: {
    phone: "(555) 456-7890",
    address: "789 Oak Ave, Your City",
    email: "hello@thelocaltable.example",
  },
};

export const LANDING_MOCK_BY_TYPE = {
  booking: LANDING_MOCK_BOOKING,
  product: LANDING_MOCK_PRODUCT,
  food: LANDING_MOCK_FOOD,
};
