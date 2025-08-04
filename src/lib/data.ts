
import type { MockData, Order } from './types';

const company1Id = 'nairobi-hardware';
const company2Id = 'mombasa-fashion';
const company3Id = 'kisumu-electronics';

export const mockData: MockData = {
  companies: [
    { id: company1Id, name: 'Nairobi Hardware', logo: 'https://placehold.co/64x64/222/fff/png?text=NH' },
    { id: company2Id, name: 'Mombasa Fashion', logo: 'https://placehold.co/64x64/ef4444/fff/png?text=MF' },
    { id: company3Id, name: 'Kisumu Electronics', logo: 'https://placehold.co/64x64/3b82f6/fff/png?text=KE' },
  ],
  accounts: [
      { email: 'manager@nairobi.com', companyId: company1Id },
      { email: 'clerk@mombasa.com', companyId: company2Id },
      { email: 'admin@kisumu.com', companyId: company3Id },
  ],
  products: {
    [company1Id]: [
       { 
        id: "DWT-789X",
        name: "DeWalt 20V MAX XR Hammer Drill",
        brand: "DeWalt",
        category: "Drills",
        price: 24500,
        discount_price: 21999,
        stock: 4,
        image: "https://placehold.co/300x300.png",
        features: [
          "Brushless motor",
          "3-speed transmission",
          "0-34,000 BPM",
          "Includes 2 batteries"
        ],
      },
      { 
        id: "BOS-456G",
        name: "Bosch Professional Angle Grinder",
        brand: "Bosch",
        category: "Grinders",
        price: 12800,
        discount_price: null,
        stock: 28,
        image: "https://placehold.co/300x300.png",
        features: [
          "1100W motor",
          "125mm disc capacity",
          "Anti-vibration handle",
          "Safety clutch"
        ],
      },
      { 
        id: "MAK-330L",
        name: "Makita Cordless Circular Saw",
        brand: "Makita",
        category: "Saws",
        price: 18750,
        discount_price: 16999,
        stock: 15,
        image: "https://placehold.co/300x300.png",
        features: [
          "18V Li-Ion battery",
          "5700 RPM",
          "Electric brake",
          "LED work light"
        ],
      },
      { id: 'p4', name: 'Safety Goggles', brand: 'Stanley', category: 'Safety', price: 500, discount_price: null, stock: 150, image: 'https://placehold.co/300x300.png', features: ['Anti-scratch', 'UV protection'] },
      { id: 'p5', name: 'Cement Bag', brand: 'Bamburi', category: 'Building Materials', price: 650, discount_price: null, stock: 200, image: 'https://placehold.co/300x300.png', features: ['50kg bag', 'Portland cement'] },
    ],
    [company2Id]: [
      { id: 'p6', name: 'T-Shirt', brand: 'Nike', category: 'Apparel', price: 1500, discount_price: null, stock: 120, image: 'https://placehold.co/300x300.png', features: ['Cotton', 'Crew neck'] },
      { id: 'p7', name: 'Jeans', brand: 'Levi\'s', category: 'Apparel', price: 3500, discount_price: null, stock: 80, image: 'https://placehold.co/300x300.png', features: ['Denim', 'Straight fit'] },
      { id: 'p8', name: 'Sneakers', brand: 'Adidas', category: 'Footwear', price: 5000, discount_price: null, stock: 40, image: 'https://placehold.co/300x300.png', features: ['Running shoes', 'Lightweight'] },
      { id: 'p9', name: 'Handbag', brand: 'Gucci', category: 'Accessories', price: 4200, discount_price: null, stock: 3, image: 'https://placehold.co/300x300.png', features: ['Leather', 'Designer'] },
    ],
    [company3Id]: [
      { id: 'p10', name: 'Smartphone', brand: 'Samsung', category: 'Mobiles', price: 45000, discount_price: null, stock: 25, image: 'https://placehold.co/300x300.png', features: ['6.5" screen', '128GB storage'] },
      { id: 'p11', name: 'Laptop', brand: 'HP', category: 'Computers', price: 95000, discount_price: null, stock: 15, image: 'https://placehold.co/300x300.png', features: ['15.6" screen', 'Core i7', '16GB RAM'] },
      { id: 'p12', name: 'Headphones', brand: 'Sony', category: 'Audio', price: 7500, discount_price: 6999, stock: 4, image: 'https://placehold.co/300x300.png', features: ['Noise-cancelling', 'Wireless'] },
    ],
  },
  transactions: {
    [company1Id]: [
      { id: 't1', productName: 'Hammer', type: 'sale', quantity: 2, total: 2400, date: '2024-07-30T10:00:00Z' },
      { id: 't2', productName: 'Power Drill', type: 'sale', quantity: 1, total: 8500, date: '2024-07-30T11:30:00Z' },
      { id: 't3', productName: 'Screwdriver Set', type: 'return', quantity: 1, total: -1800, date: '2024-07-29T15:00:00Z' },
    ],
    [company2Id]: [
      { id: 't4', productName: 'T-Shirt', type: 'sale', quantity: 5, total: 7500, date: '2024-07-30T12:00:00Z' },
      { id: 't5', productName: 'Sneakers', type: 'sale', quantity: 1, total: 5000, date: '2024-07-30T14:20:00Z' },
    ],
    [company3Id]: [
        { id: 't6', productName: 'Smartphone', type: 'sale', quantity: 1, total: 45000, date: '2024-07-30T16:00:00Z' },
    ]
  },
};

export const mockOrders: Order[] = [
    {
        orderId: 'ORD-12345',
        customerEmail: 'james.k@construction.co.ke',
        items: [
            { 
                id: "DWT-789X", name: "DeWalt 20V MAX XR Hammer Drill", brand: "DeWalt", category: "Drills", 
                price: 24500, discount_price: 21999, stock: 42, image: "https://placehold.co/300x300.png",
                features: ["Brushless motor", "3-speed transmission"],
                quantity: 1
            },
        ],
        total: 21999,
        status: 'delivered',
        date: '2024-07-28T10:00:00Z',
    },
    {
        orderId: 'ORD-67890',
        customerEmail: 'sarah.w@diy.com',
        items: [
             { 
                id: "MAK-330L", name: "Makita Cordless Circular Saw", brand: "Makita", category: "Saws", 
                price: 18750, discount_price: 16999, stock: 15, image: "https://placehold.co/300x300.png",
                features: ["18V Li-Ion battery", "5700 RPM"],
                quantity: 1
             },
             { 
                id: 'p4', name: 'Safety Goggles', brand: 'Stanley', category: 'Safety', price: 500, discount_price: null, stock: 150, image: 'https://placehold.co/300x300.png', features: ['Anti-scratch', 'UV protection'],
                quantity: 2
             }
        ],
        total: 17999,
        status: 'shipped',
        date: '2024-07-29T14:30:00Z',
    }
]
