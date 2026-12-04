export type Language = 'kk' | 'ru';

export type ProductCategory = 'skincare' | 'hair' | 'health' | 'tea' | 'home' | 'aime';

export type LoyaltyTierId = 'bronze' | 'silver' | 'gold' | 'platinum';

export interface Product {
  id: string;
  sku: string;
  category: ProductCategory;
  priceKzt: number;
  image: string;
  volume: {
    kk: string;
    ru: string;
  };
  categoryLabel: {
    kk: string;
    ru: string;
  };
  name: {
    kk: string;
    ru: string;
  };
  description: {
    kk: string;
    ru: string;
  };
  highlights: {
    kk: string[];
    ru: string[];
  };
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  role: 'client' | 'partner';
  loyaltyPoints: number;
  totalSpentKzt: number;
  tier: LoyaltyTierId;
  referralCode: string;
  referredBy: string | null;
  createdAt: string;
}

export interface OrderItemSnapshot {
  productId: string;
  nameKk: string;
  nameRu: string;
  priceKzt: number;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  userId: string | null;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'kaspi' | 'card' | 'cod';
  items: OrderItemSnapshot[];
  subtotalKzt: number;
  pointsRedeemed: number;
  discountKzt: number;
  totalKzt: number;
  pointsEarned: number;
  status: 'confirmed' | 'processing' | 'shipped';
  createdAt: string;
}

export interface LoyaltyTransaction {
  id: string;
  userId: string;
  type: 'welcome' | 'earn' | 'redeem' | 'partner_bonus';
  points: number;
  descriptionKk: string;
  descriptionRu: string;
  createdAt: string;
}

export interface LoyaltyTierMeta {
  id: LoyaltyTierId;
  nameKk: string;
  nameRu: string;
  minSpentKzt: number;
  cashbackRate: number;
  perkKk: string;
  perkRu: string;
}
