
export interface Company {
  id: string;
  name: string;
  logo: string;
  country: 'KE' | 'SO';
}

export interface UserAccount {
    email: string;
    companyId: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  discount_price: number | null;
  stock: number;
  image: string;
  features: string[];
}

export interface Transaction {
  id: string;
  productName?: string;
  type: 'sale' | 'return' | 'income' | 'expense';
  quantity?: number;
  total?: number;
  amount?: number;
  description?: string;
  date: string | Date;
}

export interface MockData {
  companies: Company[];
  accounts: UserAccount[];
  products: Record<string, Product[]>;
  transactions: Record<string, Omit<Transaction, 'date'> & { date: string }[]>;
}

export type Locale = 'en' | 'sv';

export interface CartItem extends Product {
  quantity: number;
}

export type OrderStatus = 'pending' | 'shipped' | 'delivered';

export interface Order {
  orderId: string;
  customerEmail: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  date: string;
}

export interface Employee {
    id: string;
    name: string;
    role: string;
    salary: number;
}

export interface Document {
    id: string;
    name: string;
    url: string;
}
