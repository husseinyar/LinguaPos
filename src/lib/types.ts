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
}

export interface CartItem extends Product {
  quantity: number;
}
