export interface WatchPackage {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice: number;
  shippingCost: number;
  isPopular: boolean;
  savingsBadge?: string;
  description: string;
  units: number;
  colorsIncluded: string[];
}

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  imageUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CodOrder {
  id: string;
  fullName: string;
  phoneNumber: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  selectedPackageId: string;
  selectedPackageName: string;
  totalPrice: number;
  orderStatus: 'Pending' | 'Confirmed' | 'Shipped' | 'Cancelled';
  createdAt: string;
  notes?: string;
}
