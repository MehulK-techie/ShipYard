export interface Product{id:string;name:string;tagline:string;price:number;category:string;emoji:string;accent:string;description:string;specs:string[]}
export const products:Product[]=[
  {
    "id": "wave-runner",
    "name": "Wave Runner",
    "tagline": "Everyday running sneakers built for long miles.",
    "price": 129,
    "category": "Sneakers",
    "emoji": "👟",
    "accent": "#6c8cff",
    "description": "Lightweight daily trainer with a springy foam midsole.",
    "specs": [
      "Knit upper",
      "Foam midsole",
      "320g per shoe"
    ]
  },
  {
    "id": "pulse-buds",
    "name": "Pulse Buds",
    "tagline": "Wireless earbuds with deep, clean bass.",
    "price": 89,
    "category": "Audio",
    "emoji": "🎧",
    "accent": "#a06cff",
    "description": "Compact earbuds with active noise cancellation and 8h battery.",
    "specs": [
      "ANC",
      "8h battery",
      "USB-C case"
    ]
  },
  {
    "id": "chrono-band",
    "name": "Chrono Band",
    "tagline": "Minimalist fitness tracker with 14-day battery.",
    "price": 79,
    "category": "Wearables",
    "emoji": "⌚",
    "accent": "#38bdf8",
    "description": "Tracks heart rate, sleep stages, and daily steps.",
    "specs": [
      "14-day battery",
      "AMOLED display",
      "5ATM waterproof"
    ]
  },
  {
    "id": "pocket-dock",
    "name": "Pocket Dock",
    "tagline": "6-in-1 USB-C hub for desk and travel.",
    "price": 59,
    "category": "Gadgets",
    "emoji": "🔌",
    "accent": "#f59e0b",
    "description": "Aluminum hub with 4K HDMI, SD slots, and 100W PD.",
    "specs": [
      "4K HDMI",
      "100W PD",
      "2x USB-A"
    ]
  },
  {
    "id": "trail-grip",
    "name": "Trail Grip",
    "tagline": "All-weather trail shoes with aggressive lugs.",
    "price": 149,
    "category": "Sneakers",
    "emoji": "🥾",
    "accent": "#10b981",
    "description": "Built for mud and gravel with a water-repellent upper.",
    "specs": [
      "Vibram outsole",
      "Water-repellent",
      "Rock plate"
    ]
  },
  {
    "id": "studio-cans",
    "name": "Studio Cans",
    "tagline": "Over-ear headphones tuned for clarity.",
    "price": 199,
    "category": "Audio",
    "emoji": "🎶",
    "accent": "#ec4899",
    "description": "Memory-foam earcups with 40mm drivers.",
    "specs": [
      "40mm drivers",
      "30h battery",
      "Foldable frame"
    ]
  }
];
export function getProduct(id:string){return products.find(p=>p.id===id);}
