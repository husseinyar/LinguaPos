
import type { MockData, Order } from './types';

const company1Id = 'nairobi-kenya';
const company2Id = 'mogadishu-somalia';

export const mockData: MockData = {
  companies: [
    { id: company1Id, name: 'LinguaPOS Kenya', logo: 'https://placehold.co/64x64/FFA500/fff/png?text=LK', country: 'KE' },
    { id: company2Id, name: 'LinguaPOS Somalia', logo: 'https://placehold.co/64x64/3b82f6/fff/png?text=LS', country: 'SO' },
  ],
  accounts: [
      { email: 'manager@kenya.com', companyId: company1Id },
      { email: 'clerk@somalia.com', companyId: company2Id },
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
    ],
    [company2Id]: [
      { id: 'p6', name: 'Anjero', brand: 'Local', category: 'Food', price: 1, discount_price: null, stock: 120, image: 'https://placehold.co/300x300.png', features: ['Sourdough', 'Spongy texture'] },
      { id: 'p7', name: 'Somali Tea', brand: 'Local', category: 'Beverage', price: 0.5, discount_price: null, stock: 80, image: 'https://placehold.co/300x300.png', features: ['Spiced', 'Sweet'] },
    ],
  },
  transactions: {
    [company1Id]: [
      { id: 't1', productName: 'Hammer', type: 'sale', quantity: 2, total: 2400, date: '2024-07-30T10:00:00Z' },
      { id: 't2', productName: 'Power Drill', type: 'sale', quantity: 1, total: 8500, date: '2024-07-30T11:30:00Z' },
      { id: 't3', productName: 'Screwdriver Set', type: 'return', quantity: 1, total: -1800, date: '2024-07-29T15:00:00Z' },
    ],
    [company2Id]: [
      { id: 't4', productName: 'Anjero', type: 'sale', quantity: 5, total: 5, date: '2024-07-30T12:00:00Z' },
    ],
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
