import { Feature, HeroSlide } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-main.jpg",
    headline: "TURN IT UP.",
    description:
      "Discover useful products, fresh upgrades and unexpected finds for every part of everyday life.",
    ctaText: "SHOP THE COLLECTION",
    ctaLink: "/shop",
    secondaryCtaText: "SEE WHAT'S NEW",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const heroProductImage = "/hero/hero-product.jpg";

export const frequencyCategories = [
  { label: "TECH", slug: "electronics", image: "/categories/electronics.jpg" },
  { label: "HOME", slug: "home-kitchen", image: "/categories/home-kitchen.jpg" },
  { label: "WORK", slug: "office-supplies", image: "/categories/office-supplies.jpg" },
  { label: "STYLE", slug: "fashion-accessories", image: "/categories/fashion-accessories.jpg" },
  { label: "FAMILY", slug: "baby-products", image: "/categories/baby-products.jpg" },
  { label: "TRAVEL", slug: "sports-outdoors", image: "/categories/sports-outdoors.jpg" },
  { label: "OUTDOOR", slug: "sports-outdoors", image: "/categories/sports-outdoors.jpg" },
  { label: "BEAUTY", slug: "beauty", image: "/categories/beauty.jpg" },
  { label: "PETS", slug: "pet-supplies", image: "/categories/pet-supplies.jpg" },
  { label: "WELLNESS", slug: "health-wellness", image: "/categories/health-wellness.jpg" },
  { label: "PLAY", slug: "toys-games", image: "/categories/toys-games.jpg" },
  { label: "KITCHEN", slug: "home-kitchen", image: "/categories/home-kitchen.jpg" },
];

export const moodDestinations = [
  {
    id: "1",
    title: "FOCUS MODE",
    description: "Desk upgrades, organizers, and tools for deep work.",
    image: "/banners/mood-focus.jpg",
    href: "/categories/office-supplies",
  },
  {
    id: "2",
    title: "WEEKEND MODE",
    description: "Hammocks, games, and gear for slow Saturdays.",
    image: "/banners/mood-weekend.jpg",
    href: "/categories/sports-outdoors",
  },
  {
    id: "3",
    title: "RESET MODE",
    description: "Wellness, beauty, and calm-for-the-home essentials.",
    image: "/banners/mood-reset.jpg",
    href: "/categories/health-wellness",
  },
  {
    id: "4",
    title: "GO MODE",
    description: "Travel-ready bags, totes, and on-the-move finds.",
    image: "/banners/mood-go.jpg",
    href: "/categories/fashion-accessories",
  },
  {
    id: "5",
    title: "PLAY MODE",
    description: "Toys, games, and creative kits for all ages.",
    image: "/banners/mood-play.jpg",
    href: "/categories/toys-games",
  },
];

export const whyWeaverBenefits = [
  {
    id: "1",
    icon: "sparkles",
    title: "Fresh Selection",
    description: "New products and unexpected finds added regularly across every category.",
  },
  {
    id: "2",
    icon: "tag",
    title: "Smart Value",
    description: "Competitive pricing on quality goods without the markup games.",
  },
  {
    id: "3",
    icon: "cart",
    title: "Easy Shopping",
    description: "One marketplace, one cart — browse, wishlist, and checkout with ease.",
  },
  {
    id: "4",
    icon: "refresh",
    title: "Always Something New",
    description: "A constantly changing collection worth coming back for.",
  },
];

export const features: Feature[] = whyWeaverBenefits.map((b) => ({
  id: b.id,
  icon: b.icon,
  title: b.title,
  description: b.description,
}));

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "mini-projector-portable",
  "cast-iron-dutch-oven",
  "air-fryer",
  "dog-bed",
  "bath-towel-set",
  "merino-beanie",
] as const;

export const homepageBestsellerSlugs = [
  "mini-projector-portable",
  "cast-iron-dutch-oven",
  "bath-towel-set",
  "yoga-mat",
  "magnetic-tiles-set",
  "pour-over-coffee-station",
  "dog-bed",
  "air-fryer",
] as const;

export const homepageFeaturedSlugs = [
  "mini-projector-portable",
  "pour-over-coffee-station",
  "bath-towel-set",
  "magnetic-tiles-set",
  "desk-shelf-riser",
  "air-fryer",
  "yoga-mat",
  "dog-bed",
  "peptide-serum-duo",
  "weighted-blanket-15lb",
] as const;

export const homepageNewArrivalSlugs = [
  "telescope-starter-kit",
  "peptide-serum-duo",
  "nursery-sound-machine",
  "acupressure-mat-pillow",
  "strategy-board-game",
  "pour-over-coffee-station",
] as const;

export const featuredEdit = {
  lifestyleImage: "/banners/featured-lifestyle.jpg",
  editorialCopy:
    "Curated picks that blend form, function, and a little extra energy — the kind of upgrades you notice every day.",
  productSlugs: {
    large: "mini-projector-portable",
    medium: "pour-over-coffee-station",
    small: ["peptide-serum-duo", "desk-shelf-riser"],
  },
};

export const newsletter = {
  title: "STAY AMPLIFIED.",
  description: "Fresh arrivals, new finds and deals worth turning up for.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const companyLegacyDescription =
  "WEAVER AMPLIFY LLC brings together useful products, fresh upgrades, and unexpected finds in one creative marketplace.";

/** @deprecated Legacy export for unused components */
export const aboutSection = {
  title: "Shopping Made Easy.",
  description: companyLegacyDescription,
  checklist: [
    "Wide selection across 12+ categories",
    "Competitive prices on everyday essentials",
    "Fast, reliable shipping nationwide",
    "Dedicated customer support team",
  ],
  buttonText: "Learn More About Us",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

/** @deprecated Legacy export for unused components */
export const featuredCollection = {
  title: "Featured Products",
  description: "Hand-picked favorites across electronics, home, beauty, and more.",
  bannerImage: "/banners/featured-lifestyle.jpg",
  categorySlug: "electronics",
};

/** @deprecated Legacy export for unused components */
export const promotionalBanner = {
  id: "1",
  title: "Turn Up The Deals",
  description: "Discover premium products for every part of everyday life.",
  buttonText: "Shop Deals",
  buttonLink: "/shop?sale=true",
  image: "/banners/featured-lifestyle.jpg",
};

/** @deprecated Legacy export for unused components */
export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Electronics", slug: "electronics" },
  { label: "Home & Kitchen", slug: "home-kitchen" },
  { label: "Beauty", slug: "beauty" },
  { label: "Sports", slug: "sports-outdoors" },
];
