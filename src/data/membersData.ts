import { MemberProfile } from '../types/kiosk';

export const REGISTERED_MEMBERS: MemberProfile[] = [
  {
    id: 'member_arun',
    membershipNumber: 'M000001',
    name: 'Arun Vignesh',
    avatarUrl: '/assets/arun_vignesh.jpg',
    tier: 'PLATINUM',
    discountRate: 0.20, // 20% Discount
    rewardPoints: 3450,
    phone: '9876543210',
    favoriteItems: ['Truffle Wagyu Burger', 'Parmesan Truffle Fries', 'Artisan Cold Brew'],
    matchedConfidence: 99.4,
  },
  {
    id: 'member_alex',
    membershipNumber: 'M000002',
    name: 'Alex Morgan',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    tier: 'GOLD',
    discountRate: 0.15, // 15% Discount
    rewardPoints: 1450,
    phone: '4155552345',
    favoriteItems: ['Crispy Chicken Deluxe', 'Sparkling Berry Soda'],
    matchedConfidence: 96.8,
  },
  {
    id: 'member_sarah',
    membershipNumber: 'M000003',
    name: 'Sarah Chen',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80',
    tier: 'PLATINUM',
    discountRate: 0.20, // 20% Discount
    rewardPoints: 2820,
    phone: '4155557890',
    favoriteItems: ['Classic Double Cheeseburger', 'Matcha Green Tea Latte'],
    matchedConfidence: 97.5,
  },
  {
    id: 'member_marcus',
    membershipNumber: 'M000004',
    name: 'Marcus Vance',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    tier: 'SILVER',
    discountRate: 0.10, // 10% Discount
    rewardPoints: 680,
    phone: '4155554321',
    favoriteItems: ['BBQ Smokehouse Burger', 'Loaded Cheese Fries'],
    matchedConfidence: 94.2,
  },
];
