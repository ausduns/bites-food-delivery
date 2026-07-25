export interface Category {
  id: string;
  name: string;
  icon: string;
  image?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: string;
  categories: string[];
  distance: string;
  isPromoted?: boolean;
  promotion?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isPopular?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
  restaurantId: string;
  restaurantName: string;
}

export type OrderStatus =
  | "confirmed"
  | "preparing"
  | "on-the-way"
  | "delivered";

export interface Order {
  id: string;
  restaurantName: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  estimatedDelivery: string;
  progress: number;
}
