
export type Locale = 'en' | 'sv';

export interface Product {
  id: number;
  name: {
    [key in Locale]: string;
  };
  description: {
    [key in Locale]: string;
  };
  price: number;
  stock: number;
  image: string;
  barcode: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Transaction {
  id: string;
  date: Date;
  amount: number;
  type: 'income' | 'expense';
  description: string;
}

export type OrderStatus = 'pending' | 'shipped' | 'delivered';

export interface Order {
  orderId: string;
  customerEmail: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  date: Date;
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
