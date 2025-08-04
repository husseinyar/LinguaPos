export interface Company {
  id: string;
  name: string;
  logo: string;
}

export interface UserAccount {
    email: string;
    companyId: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
}

export interface Transaction {
  id: string;
  productName: string;
  type: 'sale' | 'return';
  quantity: number;
  total: number;
  date: string;
}

export interface MockData {
  companies: Company[];
  accounts: UserAccount[];
  products: Record<string, Product[]>;
  transactions: Record<string, Transaction[]>;
}
