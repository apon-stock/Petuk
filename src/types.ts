export interface UserProfile {
  email: string;
  name: string;
  campus: string;
  hallOrHostel: string;
  walletBalance: number;
  activeMealPlan: string;
  todayMeal: {
    name: string;
    description: string;
    cook: string;
    deliveryTime: string;
    hubLocation: string;
    status: 'preparing' | 'batched' | 'en_route' | 'delivered';
  };
}

export interface MenuItem {
  id: string;
  day: string;
  name: string;
  bengaliName: string;
  description: string;
  price: number;
  calories: number;
  protein: string;
  cookName: string;
  tag: string;
  image?: string;
}

export interface CampusHub {
  id: string;
  name: string;
  code: string;
  city: string;
  activeStudents: number;
  waitlistCount: number;
  cooksActive: number;
  status: 'active_pilot' | 'launching_soon' | 'waitlist_open';
  batchTimes: string[];
}
