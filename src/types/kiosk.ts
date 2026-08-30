export type KioskScreen =
  | 'WELCOME'
  | 'MEMBER_LOGIN'
  | 'CATEGORIES'
  | 'PRODUCTS'
  | 'CUSTOMIZE'
  | 'CART'
  | 'PHONE_OPT_IN'
  | 'PHONE_INPUT'
  | 'ORDER_TYPE'
  | 'ORDER_CONFIRM'
  | 'PAYMENT'
  | 'PAYMENT_PROCESSING'
  | 'ORDER_SUCCESS'
  | 'ORDER_STATUS'
  | 'PICKUP';

export type OrderType = 'DINE_IN' | 'TAKE_OUT';

export type PaymentMethod =
  | 'CREDIT_CARD'
  | 'APPLE_PAY'
  | 'GOOGLE_PAY'
  | 'GIFT_CARD'
  | 'CASH';

export type OrderStatus =
  | 'RECEIVED'
  | 'PREPARING'
  | 'COOKING'
  | 'PLATING'
  | 'READY'
  | 'COMPLETED';

export interface ModifierOption {
  id: string;
  name: string;
  price: number;
  calories?: number;
  isDefault?: boolean;
  conflictsWith?: string[];
}

export interface ModifierGroup {
  id: string;
  title: string;
  type: 'SINGLE' | 'MULTIPLE' | 'REMOVAL';
  required?: boolean;
  min?: number;
  max?: number;
  maxSelections?: number;
  options: ModifierOption[];
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  basePrice?: number;
  price: number;
  imageUrl?: string;
  image: string;
  calories?: number;
  prepTimeMinutes?: number;
  isVegetarian?: boolean;
  vegetarian?: boolean;
  isSpicy?: boolean;
  spicy?: boolean;
  isPopular?: boolean;
  popular?: boolean;
  isChefSpecial?: boolean;
  chefSpecial?: boolean;
  available?: boolean;
  glutenFree?: boolean;
  modifierGroups?: ModifierGroup[];
  allergens?: string[];
}

export interface Category {
  id: string;
  name: string;
  imageUrl?: string;
  image: string;
  itemCount: number;
  description?: string;
  icon?: string;
  iconName?: string;
  highlight?: string | boolean;
}

export interface SelectedModifier {
  groupId: string;
  groupTitle: string;
  optionId: string;
  optionName: string;
  price: number;
  isRemoval?: boolean;
}

export interface CartItem {
  cartItemId?: string;
  id?: string;
  productId?: string;
  name?: string;
  basePrice?: number;
  product: Product;
  quantity: number;
  selectedModifiers: SelectedModifier[];
  specialInstructions?: string;
  unitPrice: number;
  itemTotal: number;
  totalPrice?: number;
  image?: string;
}

export interface MemberProfile {
  id: string;
  membershipNumber: string;
  name: string;
  avatarUrl?: string;
  tier: 'GOLD' | 'PLATINUM' | 'SILVER';
  discountRate: number; // e.g. 0.20 = 20% discount
  rewardPoints: number;
  phone: string;
  favoriteItems?: string[];
  matchedConfidence?: number;
}

export interface Order {
  orderId: string;
  orderNumber: string;
  membershipNumber?: string;
  createdAt: string;
  items: CartItem[];
  orderType: OrderType;
  tableNumber?: string;
  phoneNumber?: string;
  paymentMethod: PaymentMethod;
  subtotal: number;
  memberDiscountAmount: number;
  tax: number;
  total: number;
  status: OrderStatus;
  estimatedPickupTime: string;
  estimatedMinutes?: number;
  smsAlertOptIn?: boolean;
  receiptSentTo?: {
    sms?: boolean;
    email?: string;
    printed?: boolean;
  };
  member?: MemberProfile;
}

export interface AccessibilitySettings {
  highContrast: boolean;
  largeText: boolean;
  screenReader: boolean;
  screenReaderActive?: boolean;
  soundVolume?: number;
  reducedMotion: boolean;
  wheelchairMode?: boolean;
}

export interface KioskConfig {
  restaurantName: string;
  restaurantTagline?: string;
  logoUrl?: string;
  taxRate: number;
  idleTimeoutSeconds: number;
  idleWarningSeconds: number;
  currencySymbol: string;
  voiceAssistEnabled: boolean;
  soundEffectsEnabled: boolean;
  smsAlertsEnabled: boolean;
  phoneCollectionEnabled: boolean;
  kitchenPrepSpeed?: 'FAST' | 'NORMAL' | 'SLOW' | 'INSTANT';
}
