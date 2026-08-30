import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  KioskScreen,
  Product,
  Category,
  CartItem,
  Order,
  OrderType,
  PaymentMethod,
  KioskConfig,
  AccessibilitySettings,
  SelectedModifier,
  MemberProfile,
} from '../types/kiosk';
import { CATEGORIES, PRODUCTS } from '../data/menuData';
import { translations, TranslationSchema } from '../data/translations';

interface KioskContextType {
  // Navigation
  currentScreen: KioskScreen;
  screenHistory: KioskScreen[];
  navigate: (screen: KioskScreen) => void;
  goBack: () => void;
  
  // Data
  categories: Category[];
  products: Product[];
  selectedCategoryId: string;
  setSelectedCategoryId: (id: string) => void;
  
  // Customization
  customizingProduct: Product | null;
  editingCartItem: CartItem | null;
  startCustomizing: (product: Product) => void;
  startEditingCartItem: (cartItem: CartItem) => void;
  closeCustomizer: () => void;

  // VIP Membership
  activeMember: MemberProfile | null;
  loginMember: (member: MemberProfile) => void;
  logoutMember: () => void;
  memberDiscountRate: number;
  memberDiscountAmount: number;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, modifiers: SelectedModifier[], quantity?: number, notes?: string) => void;
  updateCartItem: (cartItemId: string, modifiers: SelectedModifier[], quantity: number, notes?: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  
  // Totals & Math
  subtotal: number;
  tax: number;
  total: number;
  itemCount: number;
  
  // Order Configuration
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  tableNumber: string;
  setTableNumber: (table: string) => void;
  phoneNumber: string;
  setPhoneNumber: (phone: string) => void;
  smsAlertOptIn: boolean;
  setSmsAlertOptIn: (optIn: boolean) => void;
  paymentMethod: PaymentMethod;
  setPaymentMethod: (method: PaymentMethod) => void;
  
  // Active Order / Kitchen Status
  currentOrder: Order | null;
  createOrder: () => Order;
  updateOrderStatus: (status: Order['status']) => void;
  resetKiosk: (forceWelcome?: boolean) => void;
  
  // Modals & Drawers
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  voiceOpen: boolean;
  setVoiceOpen: (open: boolean) => void;
  a11yModalOpen: boolean;
  setA11yModalOpen: (open: boolean) => void;
  adminDrawerOpen: boolean;
  setAdminDrawerOpen: (open: boolean) => void;
  cancelModalOpen: boolean;
  setCancelModalOpen: (open: boolean) => void;
  idleWarningOpen: boolean;
  setIdleWarningOpen: (open: boolean) => void;
  
  // Settings & Localization
  config: KioskConfig;
  updateConfig: (partial: Partial<KioskConfig>) => void;
  a11y: AccessibilitySettings;
  updateA11y: (partial: Partial<AccessibilitySettings>) => void;
  currentLanguage: string;
  setLanguage: (lang: string) => void;
  t: TranslationSchema;
  
  // Quick demo presets
  loadDemoOrder: () => void;
}

const DEFAULT_CONFIG: KioskConfig = {
  restaurantName: 'Aura Bistro & Bar',
  taxRate: 0.0825,
  idleTimeoutSeconds: 60,
  idleWarningSeconds: 15,
  currencySymbol: '$',
  voiceAssistEnabled: true,
  soundEffectsEnabled: true,
  smsAlertsEnabled: true,
  phoneCollectionEnabled: true,
  kitchenPrepSpeed: 'FAST',
};

const KioskContext = createContext<KioskContextType | null>(null);

export const KioskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<KioskScreen>('WELCOME');
  const [screenHistory, setScreenHistory] = useState<KioskScreen[]>([]);
  
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('burgers');
  const [customizingProduct, setCustomizingProduct] = useState<Product | null>(null);
  const [editingCartItem, setEditingCartItem] = useState<CartItem | null>(null);

  // VIP Member State
  const [activeMember, setActiveMember] = useState<MemberProfile | null>(null);
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType>('TAKE_OUT');
  const [tableNumber, setTableNumber] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [smsAlertOptIn, setSmsAlertOptIn] = useState<boolean>(true);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('APPLE_PAY');
  
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  
  // Modals
  const [searchOpen, setSearchOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [a11yModalOpen, setA11yModalOpen] = useState(false);
  const [adminDrawerOpen, setAdminDrawerOpen] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [idleWarningOpen, setIdleWarningOpen] = useState(false);
  
  // Config & A11y
  const [config, setConfig] = useState<KioskConfig>(DEFAULT_CONFIG);
  const [a11y, setA11y] = useState<AccessibilitySettings>({
    largeText: false,
    highContrast: false,
    reducedMotion: false,
    wheelchairMode: false,
    screenReader: false,
  });
  const [currentLanguage, setLanguage] = useState<string>('en');

  const t = useMemo(() => translations[currentLanguage] || translations.en, [currentLanguage]);

  const navigate = useCallback((screen: KioskScreen) => {
    setCurrentScreen((prev) => {
      if (prev !== screen) {
        setScreenHistory((hist) => [...hist, prev]);
      }
      return screen;
    });
  }, []);

  const goBack = useCallback(() => {
    setScreenHistory((hist) => {
      if (hist.length === 0) {
        setCurrentScreen('WELCOME');
        return [];
      }
      const newHist = [...hist];
      const previousScreen = newHist.pop()!;
      setCurrentScreen(previousScreen);
      return newHist;
    });
  }, []);

  const startCustomizing = useCallback((product: Product) => {
    setCustomizingProduct(product);
    setEditingCartItem(null);
    navigate('CUSTOMIZE');
  }, [navigate]);

  const startEditingCartItem = useCallback((cartItem: CartItem) => {
    const originalProduct = PRODUCTS.find((p) => p.id === cartItem.product.id) || cartItem.product;
    setCustomizingProduct(originalProduct);
    setEditingCartItem(cartItem);
    navigate('CUSTOMIZE');
  }, [navigate]);

  const closeCustomizer = useCallback(() => {
    setCustomizingProduct(null);
    setEditingCartItem(null);
    goBack();
  }, [goBack]);

  const loginMember = useCallback((member: MemberProfile) => {
    setActiveMember(member);
    if (member.phone) {
      setPhoneNumber(member.phone);
    }
  }, []);

  const logoutMember = useCallback(() => {
    setActiveMember(null);
  }, []);

  const addToCart = useCallback(
    (product: Product, modifiers: SelectedModifier[], quantity = 1, notes = '') => {
      const prodPrice = product.price ?? product.basePrice ?? 0;
      const modifierSum = modifiers.reduce((sum, mod) => sum + (mod.price > 0 ? mod.price : 0), 0);
      const unitPrice = Number((prodPrice + modifierSum).toFixed(2));
      const itemTotal = Number((unitPrice * quantity).toFixed(2));

      const newItem: CartItem = {
        cartItemId: `cart_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        product,
        quantity,
        selectedModifiers: modifiers,
        specialInstructions: notes,
        unitPrice,
        itemTotal,
      };

      setCart((prev) => [...prev, newItem]);
      setCustomizingProduct(null);
      setEditingCartItem(null);
      setCurrentScreen((curr) => (curr === 'CUSTOMIZE' ? 'PRODUCTS' : curr));
    },
    []
  );

  const updateCartItem = useCallback(
    (cartItemId: string, modifiers: SelectedModifier[], quantity: number, notes = '') => {
      setCart((prev) =>
        prev.map((item) => {
          const targetId = item.cartItemId || item.id;
          if (targetId !== cartItemId) return item;
          const prodPrice = item.product.price ?? item.product.basePrice ?? 0;
          const modifierSum = modifiers.reduce((sum, mod) => sum + (mod.price > 0 ? mod.price : 0), 0);
          const unitPrice = Number((prodPrice + modifierSum).toFixed(2));
          const itemTotal = Number((unitPrice * quantity).toFixed(2));
          return {
            ...item,
            selectedModifiers: modifiers,
            quantity,
            unitPrice,
            itemTotal,
            specialInstructions: notes,
          };
        })
      );
      setCustomizingProduct(null);
      setEditingCartItem(null);
      setCurrentScreen('CART');
    },
    []
  );

  const updateQuantity = useCallback((cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          const targetId = item.cartItemId || item.id;
          if (targetId !== cartItemId) return item;
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          return {
            ...item,
            quantity: newQty,
            itemTotal: Number((item.unitPrice * newQty).toFixed(2)),
          };
        })
        .filter(Boolean) as CartItem[]
    );
  }, []);

  const removeFromCart = useCallback((cartItemId: string) => {
    setCart((prev) => prev.filter((item) => (item.cartItemId || item.id) !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  // VIP Member Discount Calculations
  const memberDiscountRate = useMemo(() => {
    return activeMember ? activeMember.discountRate : 0;
  }, [activeMember]);

  const subtotal = useMemo(() => {
    return Number(cart.reduce((sum, item) => sum + (item.itemTotal ?? item.totalPrice ?? 0), 0).toFixed(2));
  }, [cart]);

  const memberDiscountAmount = useMemo(() => {
    if (!activeMember || memberDiscountRate <= 0) return 0;
    return Number((subtotal * memberDiscountRate).toFixed(2));
  }, [subtotal, activeMember, memberDiscountRate]);

  const discountedSubtotal = useMemo(() => {
    return Math.max(0, Number((subtotal - memberDiscountAmount).toFixed(2)));
  }, [subtotal, memberDiscountAmount]);

  const tax = useMemo(() => {
    return Number((discountedSubtotal * config.taxRate).toFixed(2));
  }, [discountedSubtotal, config.taxRate]);

  const total = useMemo(() => {
    return Number((discountedSubtotal + tax).toFixed(2));
  }, [discountedSubtotal, tax]);

  const itemCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const createOrder = useCallback((): Order => {
    const prefixLetter = orderType === 'DINE_IN' ? 'D' : 'A';
    const orderNum = `${prefixLetter}${Math.floor(100 + Math.random() * 900)}`;

    const newOrder: Order = {
      orderId: `ORD-${Date.now()}`,
      orderNumber: orderNum,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: [...cart],
      orderType,
      tableNumber: orderType === 'DINE_IN' ? tableNumber || '12' : undefined,
      phoneNumber: phoneNumber.trim() ? phoneNumber : undefined,
      paymentMethod,
      subtotal,
      memberDiscountAmount,
      tax,
      total,
      status: 'RECEIVED',
      estimatedPickupTime: `${Math.max(4, Math.min(12, 4 + cart.length * 2))} mins`,
      member: activeMember || undefined,
      receiptSentTo: {
        sms: smsAlertOptIn && Boolean(phoneNumber.trim()),
      },
    };

    setCurrentOrder(newOrder);
    return newOrder;
  }, [
    cart,
    subtotal,
    memberDiscountAmount,
    tax,
    total,
    orderType,
    tableNumber,
    phoneNumber,
    smsAlertOptIn,
    paymentMethod,
    activeMember,
  ]);

  const updateOrderStatus = useCallback((status: Order['status']) => {
    setCurrentOrder((prev) => (prev ? { ...prev, status } : null));
  }, []);

  const resetKiosk = useCallback((forceWelcome = true) => {
    setCart([]);
    setScreenHistory([]);
    setCustomizingProduct(null);
    setEditingCartItem(null);
    setPhoneNumber('');
    setTableNumber('');
    setCurrentOrder(null);
    setActiveMember(null);
    setSearchOpen(false);
    setVoiceOpen(false);
    setCancelModalOpen(false);
    setIdleWarningOpen(false);
    if (forceWelcome) {
      setCurrentScreen('WELCOME');
    }
  }, []);

  const updateConfig = useCallback((partial: Partial<KioskConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  }, []);

  const updateA11y = useCallback((partial: Partial<AccessibilitySettings>) => {
    setA11y((prev) => ({ ...prev, ...partial }));
  }, []);

  const loadDemoOrder = useCallback(() => {
    const burger = PRODUCTS.find((p) => p.id === 'b1')!;
    const fries = PRODUCTS.find((p) => p.id === 'sd1')!;
    const drink = PRODUCTS.find((p) => p.id === 'dr1')!;

    setCart([
      {
        cartItemId: `demo_1`,
        product: burger,
        quantity: 1,
        unitPrice: 13.24,
        itemTotal: 13.24,
        selectedModifiers: [
          { groupId: 'bread_choice', groupTitle: 'Bun', optionId: 'bun_brioche', optionName: 'Toasted Brioche Bun', price: 0 },
          { groupId: 'extras', groupTitle: 'Extras', optionId: 'extra_bacon', optionName: 'Applewood Smoked Bacon', price: 1.75 },
          { groupId: 'removals', groupTitle: 'Removals', optionId: 'no_onion', optionName: 'No Red Onion', price: 0, isRemoval: true },
        ],
        specialInstructions: 'Well-done bacon please',
      },
      {
        cartItemId: `demo_2`,
        product: fries,
        quantity: 1,
        unitPrice: fries.price,
        itemTotal: fries.price,
        selectedModifiers: [],
      },
      {
        cartItemId: `demo_3`,
        product: drink,
        quantity: 1,
        unitPrice: drink.price,
        itemTotal: drink.price,
        selectedModifiers: [
          { groupId: 'ice_level', groupTitle: 'Ice', optionId: 'ice_light', optionName: 'Light Ice', price: 0 },
        ],
      },
    ]);
  }, []);

  // Apply a11y root classes
  useEffect(() => {
    const root = document.documentElement;
    if (a11y.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    if (a11y.largeText) {
      root.classList.add('large-text');
    } else {
      root.classList.remove('large-text');
    }
  }, [a11y.highContrast, a11y.largeText]);

  return (
    <KioskContext.Provider
      value={{
        currentScreen,
        screenHistory,
        navigate,
        goBack,
        categories: CATEGORIES,
        products: PRODUCTS,
        selectedCategoryId,
        setSelectedCategoryId,
        customizingProduct,
        editingCartItem,
        startCustomizing,
        startEditingCartItem,
        closeCustomizer,
        activeMember,
        loginMember,
        logoutMember,
        memberDiscountRate,
        memberDiscountAmount,
        cart,
        addToCart,
        updateCartItem,
        updateQuantity,
        removeFromCart,
        clearCart,
        subtotal,
        tax,
        total,
        itemCount,
        orderType,
        setOrderType,
        tableNumber,
        setTableNumber,
        phoneNumber,
        setPhoneNumber,
        smsAlertOptIn,
        setSmsAlertOptIn,
        paymentMethod,
        setPaymentMethod,
        currentOrder,
        createOrder,
        updateOrderStatus,
        resetKiosk,
        searchOpen,
        setSearchOpen,
        voiceOpen,
        setVoiceOpen,
        a11yModalOpen,
        setA11yModalOpen,
        adminDrawerOpen,
        setAdminDrawerOpen,
        cancelModalOpen,
        setCancelModalOpen,
        idleWarningOpen,
        setIdleWarningOpen,
        config,
        updateConfig,
        a11y,
        updateA11y,
        currentLanguage,
        setLanguage,
        t,
        loadDemoOrder,
      }}
    >
      {children}
    </KioskContext.Provider>
  );
};

export const useKiosk = () => {
  const context = useContext(KioskContext);
  if (!context) {
    throw new Error('useKiosk must be used within KioskProvider');
  }
  return context;
};
