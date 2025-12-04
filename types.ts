export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  link: string;
  category?: string;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CheckoutDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  paymentMethod: 'cod';
}

export type OrderStatus = 'Pending' | 'Accepted' | 'Shipped' | 'Cancelled';

export interface Order {
  id: string;
  date: string;
  customer: CheckoutDetails;
  items: CartItem[];
  total: number;
  status: OrderStatus;
}