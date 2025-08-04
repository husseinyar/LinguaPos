import type { MockData } from './types';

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
      { id: 'p1', name: 'Hammer', category: 'Tools', price: 1200, stock: 50, image: 'https://placehold.co/300x300.png' },
      { id: 'p2', name: 'Screwdriver Set', category: 'Tools', price: 1800, stock: 35, image: 'https://placehold.co/300x300.png' },
      { id: 'p3', name: 'Power Drill', category: 'Power Tools', price: 8500, stock: 12, image: 'https://placehold.co/300x300.png' },
      { id: 'p4', name: 'Safety Goggles', category: 'Safety', price: 500, stock: 150, image: 'https://placehold.co/300x300.png' },
      { id: 'p5', name: 'Cement Bag', category: 'Building Materials', price: 650, stock: 200, image: 'https://placehold.co/300x300.png' },
    ],
    [company2Id]: [
      { id: 'p6', name: 'T-Shirt', category: 'Apparel', price: 1500, stock: 120, image: 'https://placehold.co/300x300.png' },
      { id: 'p7', name: 'Jeans', category: 'Apparel', price: 3500, stock: 80, image: 'https://placehold.co/300x300.png' },
      { id: 'p8', name: 'Sneakers', category: 'Footwear', price: 5000, stock: 40, image: 'https://placehold.co/300x300.png' },
      { id: 'p9', name: 'Handbag', category: 'Accessories', price: 4200, stock: 3, image: 'https://placehold.co/300x300.png' },
    ],
    [company3Id]: [
      { id: 'p10', name: 'Smartphone', category: 'Mobiles', price: 45000, stock: 25, image: 'https://placehold.co/300x300.png' },
      { id: 'p11', name: 'Laptop', category: 'Computers', price: 95000, stock: 15, image: 'https://placehold.co/300x300.png' },
      { id: 'p12', name: 'Headphones', category: 'Audio', price: 7500, stock: 4, image: 'https://placehold.co/300x300.png' },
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
