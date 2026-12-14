export type ServiceCategory =
  | 'تصميم'
  | 'برمجة'
  | 'كتابة وترجمة'
  | 'تسويق'
  | 'فيديو وصوت'
  | 'أعمال'
  | 'تعليم وتدريب';

export type SortOption =
  | 'newest'
  | 'rating-desc'
  | 'price-asc'
  | 'price-desc'
  | 'delivery-asc';

export type AppRoute =
  | '/'
  | '/login'
  | '/barbers'
  | '/download'
  | '/add-service'
  | '/support'
  | '/category'
  | '/messages'
  | '/offers'
  | '/community'
  | '/service-requests'
  | '/cart'
  | '/orders'
  | '/profile'
  | '/favorites'
  | '/seller-dashboard'
  | '/creator'
  | '/service';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  deliveryDays: number;
  rating: number;
  reviewsCount: number;
  priceEgp: number;
  sellerName: string;
  sellerId: string;
  createdAt: string;
}

export interface ServiceFilters {
  query: string;
  category: ServiceCategory | 'all';
  sortBy: SortOption;
  minPrice: string;
  maxPrice: string;
  maxDeliveryDays: string;
  minRating: string;
}

export interface CategoryMeta {
  id: ServiceCategory;
  label: string;
  iconClass: string;
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
}

export interface AuthUser {
  name: string;
  fullName?: string;
  email: string;
  birthDate?: string;
  payoutMethod?: string;
}

export interface BarberSalon {
  id: string;
  name: string;
  city: string;
  hours: string;
  phone: string;
  services: string[];
  barbers: string[];
  slots: string[];
}

export interface SupportTicket {
  id: string;
  issueType: string;
  title: string;
  details: string;
  status: string;
  createdAt: string;
}

export interface ServiceRequestItem {
  id: string;
  title: string;
  category: ServiceCategory;
  maxBudgetEgp: number;
  maxDays: number;
  details: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
}
