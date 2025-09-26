export interface Product {
  id: string;
  name: string;
  additionalInfo: string;
  image: any;
  manufacturer: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  isPopular?: boolean;
  rating: number;
  reviewsCount: number;
  description: string;
  ingredients?: string;
  nutritionalInfo?: string;
  weight: string;
  expiryDate: string;
  barcode: string;
}

export interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onProductPress: (product: Product) => void;
}

export interface ProductDetailModalProps {
  product: Product | null;
  visible: boolean;
  onClose: () => void;
}

export type SortOption = 'name' | 'price_asc' | 'price_desc';

export interface SortConfig {
  label: string;
  value: SortOption;
}
