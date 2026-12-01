export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  image: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    image: "/products/wave-runner.svg",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    image: "/products/pulse-buds.svg",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "chrono-band",
    name: "Chrono Band",
    tagline: "Minimalist fitness tracker with 14-day battery.",
    price: 79,
    category: "Wearables",
    image: "/products/chrono-band.svg",
    accent: "#38bdf8",
    description:
      "Tracks heart rate, sleep stages, and daily steps without constant charging.",
    specs: ["14-day battery", "AMOLED display", "5ATM water resistant", "Sleep tracking"],
  },
  {
    id: "pocket-dock",
    name: "Pocket Dock",
    tagline: "6-in-1 USB-C hub for desk and travel.",
    price: 59,
    category: "Gadgets",
    image: "/products/pocket-dock.svg",
    accent: "#f59e0b",
    description:
      "Anodized aluminum hub adding 4K HDMI, SD card slots, and 100W pass-through charging.",
    specs: ["4K 60Hz HDMI", "100W PD charging", "2x USB-A 3.0", "SD/microSD reader"],
  },
  {
    id: "trail-grip",
    name: "Trail Grip",
    tagline: "All-weather trail shoes with aggressive lugs.",
    price: 149,
    category: "Sneakers",
    image: "/products/trail-grip.svg",
    accent: "#10b981",
    description:
      "Built for mud, gravel, and steep ascents with a water-repellent membrane.",
    specs: ["Vibram outsole", "Water-repellent upper", "Rock plate", "350g per shoe"],
  },
  {
    id: "studio-cans",
    name: "Studio Cans",
    tagline: "Over-ear headphones tuned for clarity.",
    price: 199,
    category: "Audio",
    image: "/products/studio-cans.svg",
    accent: "#ec4899",
    description:
      "Plush memory-foam earcups paired with 40mm drivers for fatigue-free listening.",
    specs: ["40mm drivers", "30h battery", "Wired + Bluetooth", "Foldable frame"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
