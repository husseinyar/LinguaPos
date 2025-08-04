import type { Product } from './types';

export const dummyProducts: Product[] = [
  {
    id: "DWT-789X",
    name: "DeWalt 20V MAX XR Hammer Drill",
    brand: "DeWalt",
    category: "Drills",
    price: 24500,
    discount_price: 21999,
    stock: 42,
    features: [
      "Brushless motor",
      "3-speed transmission",
      "0-34,000 BPM",
      "Includes 2 batteries"
    ],
    image: 'https://placehold.co/600x400.png',
    barcode: 'DWT-789X'
  },
  {
    id: "BOS-456G",
    name: "Bosch Professional Angle Grinder",
    brand: "Bosch",
    category: "Grinders",
    price: 12800,
    discount_price: null,
    stock: 28,
    features: [
      "1100W motor",
      "125mm disc capacity",
      "Anti-vibration handle",
      "Safety clutch"
    ],
    image: 'https://placehold.co/600x400.png',
    barcode: 'BOS-456G'
  },
  {
    id: "MAK-330L",
    name: "Makita Cordless Circular Saw",
    brand: "Makita",
    category: "Saws",
    price: 18750,
    discount_price: 16999,
    stock: 15,
    features: [
      "18V Li-Ion battery",
      "5700 RPM",
      "Electric brake",
      "LED work light"
    ],
    image: 'https://placehold.co/600x400.png',
    barcode: 'MAK-330L'
  }
];
