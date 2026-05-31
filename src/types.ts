export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  meeshoUrl: string;
  images: string[]; // Base64 data urls or standard HTTP URLs
  isFeatured: boolean;
  isBestSeller: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  avatarUrl?: string;
  date: string;
}

export interface DashboardStats {
  totalProducts: number;
  featuredCount: number;
  bestSellerCount: number;
  categoryCount: number;
}
