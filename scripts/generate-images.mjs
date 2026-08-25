import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const colors = {
  primary: "#111111",
  secondary: "#635BFF",
  accent: "#FF5C35",
  highlight: "#D8FF3E",
  light: "#F5F5F2",
  gray: "#D9D9D4",
  white: "#FFFFFF",
};

function createSvg(width, height, bg, label, sublabel = "", textColor = colors.primary) {
  const safeLabel = label.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const safeSub = sublabel.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="${bg}"/>
  <rect x="20" y="20" width="${width - 40}" height="${height - 40}" fill="none" stroke="${textColor}" stroke-width="1" opacity="0.15" rx="8"/>
  <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="${textColor}" font-family="system-ui, sans-serif" font-size="${Math.min(width, height) * 0.06}" font-weight="600">${safeLabel}</text>
  ${sublabel ? `<text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="${textColor}" font-family="system-ui, sans-serif" font-size="${Math.min(width, height) * 0.035}" opacity="0.6">${safeSub}</text>` : ""}
</svg>`;
}

function createLogo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="44" viewBox="0 0 220 44" fill="none">
  <rect x="0" y="6" width="6" height="32" rx="1" fill="${colors.secondary}"/>
  <rect x="10" y="14" width="6" height="24" rx="1" fill="${colors.accent}"/>
  <rect x="20" y="10" width="6" height="28" rx="1" fill="${colors.highlight}"/>
  <rect x="30" y="18" width="6" height="20" rx="1" fill="${colors.secondary}"/>
  <text x="46" y="20" fill="${colors.white}" font-family="system-ui, sans-serif" font-size="15" font-weight="800" letter-spacing="-0.3">WEAVER</text>
  <text x="46" y="36" fill="${colors.secondary}" font-family="system-ui, sans-serif" font-size="15" font-weight="800" letter-spacing="-0.3">AMPLIFY</text>
</svg>`;
}

function createFavicon() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
  <rect width="32" height="32" rx="6" fill="${colors.primary}"/>
  <rect x="6" y="8" width="3" height="16" rx="1" fill="${colors.secondary}"/>
  <rect x="11" y="12" width="3" height="12" rx="1" fill="${colors.accent}"/>
  <rect x="16" y="10" width="3" height="14" rx="1" fill="${colors.highlight}"/>
  <rect x="21" y="14" width="3" height="10" rx="1" fill="${colors.secondary}"/>
</svg>`;
}

function createPaymentIcon(name, color) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="32" viewBox="0 0 48 32">
  <rect width="48" height="32" rx="4" fill="${colors.light}" stroke="${colors.gray}" stroke-width="1"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${color}" font-family="system-ui, sans-serif" font-size="8" font-weight="700">${name}</text>
  </svg>`;
}

function writeImage(dir, name, content) {
  fs.writeFileSync(path.join(dir, name), content);
}

const root = path.join(__dirname, "..", "public");

fs.mkdirSync(path.join(root, "logo"), { recursive: true });
writeImage(path.join(root, "logo"), "logo.svg", createLogo());

fs.mkdirSync(path.join(root, "hero"), { recursive: true });
const heroItems = [
  { name: "hero-main.jpg", label: "Turn It Up", sub: "Weaver Amplify", bg: colors.light },
  { name: "hero-product.jpg", label: "Featured Product", sub: "Amplified Edit", bg: "#E8E6FF" },
];
heroItems.forEach((item) => {
  writeImage(path.join(root, "hero"), item.name, createSvg(1400, 900, item.bg, item.label, item.sub, colors.primary));
});

fs.mkdirSync(path.join(root, "banners"), { recursive: true });
const bannerItems = [
  { name: "about.jpg", label: "About Weaver Amplify", sub: "Creative Marketplace", bg: colors.light },
  { name: "featured-lifestyle.jpg", label: "The Amplify Edit", sub: "Curated Finds", bg: "#E8E6FF" },
  { name: "mood-focus.jpg", label: "Focus Mode", sub: "Deep Work", bg: colors.primary, textColor: colors.white },
  { name: "mood-weekend.jpg", label: "Weekend Mode", sub: "Slow Saturdays", bg: "#EDE9FE" },
  { name: "mood-reset.jpg", label: "Reset Mode", sub: "Calm Essentials", bg: "#FFF1EC" },
  { name: "mood-go.jpg", label: "Go Mode", sub: "On The Move", bg: colors.light },
  { name: "mood-play.jpg", label: "Play Mode", sub: "All Ages Fun", bg: "#F0FFF0" },
];
bannerItems.forEach((item) => {
  writeImage(
    path.join(root, "banners"),
    item.name,
    createSvg(800, 600, item.bg, item.label, item.sub, item.textColor || colors.primary)
  );
});

const categoryItems = [
  { name: "electronics.jpg", label: "Electronics" },
  { name: "home-kitchen.jpg", label: "Home & Kitchen" },
  { name: "bathroom.jpg", label: "Bathroom" },
  { name: "educational-toys.jpg", label: "Educational Toys" },
  { name: "pet-supplies.jpg", label: "Pet Supplies" },
  { name: "beauty.jpg", label: "Beauty" },
  { name: "sports-outdoors.jpg", label: "Sports & Outdoors" },
  { name: "office-supplies.jpg", label: "Office" },
  { name: "fashion-accessories.jpg", label: "Fashion" },
  { name: "baby-products.jpg", label: "Baby" },
  { name: "toys-games.jpg", label: "Toys & Games" },
  { name: "health-wellness.jpg", label: "Health & Wellness" },
];
fs.mkdirSync(path.join(root, "categories"), { recursive: true });
categoryItems.forEach((item) => {
  writeImage(path.join(root, "categories"), item.name, createSvg(400, 300, colors.light, item.label));
});

const payments = [
  { name: "visa.svg", label: "VISA", color: "#1A1F71" },
  { name: "mastercard.svg", label: "MC", color: "#EB001B" },
  { name: "amex.svg", label: "AMEX", color: "#006FCF" },
  { name: "paypal.svg", label: "PayPal", color: "#003087" },
  { name: "apple-pay.svg", label: "Pay", color: "#000000" },
];
fs.mkdirSync(path.join(root, "payments"), { recursive: true });
payments.forEach((p) => writeImage(path.join(root, "payments"), p.name, createPaymentIcon(p.label, p.color)));

const productsFile = fs.readFileSync(path.join(__dirname, "..", "data", "products.ts"), "utf8");
const slugMatches = [...productsFile.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
const productColors = ["#E8E6FF", "#FFF1EC", "#F0FFF0", "#EDE9FE", "#FFF8E6", "#F5F5F2"];

fs.mkdirSync(path.join(root, "products"), { recursive: true });
slugMatches.forEach((slug, i) => {
  const label = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  for (let j = 1; j <= 2; j++) {
    writeImage(
      path.join(root, "products"),
      `${slug}-${j}.jpg`,
      createSvg(600, 750, productColors[i % productColors.length], label, `View ${j}`, colors.primary)
    );
  }
});

fs.mkdirSync(path.join(root, "app"), { recursive: true });
writeImage(path.join(root, "..", "app"), "icon.svg", createFavicon());

console.log("Generated Weaver Amplify placeholder assets");
