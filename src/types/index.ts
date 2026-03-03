// ─── Core Domain Types ───────────────────────────────────────────────────────

export interface UserPreferences {
    defaultCurrency: string;
    notificationMethod: 'email' | 'sms' | 'inapp';
    preferredLanguage: string;
    darkMode: boolean;
}

export interface User {
    id: string;
    email: string;
    name: string;
    role: 'farmer' | 'trader' | 'admin';
    location: string;
    profileImage?: string;
    preferences: UserPreferences;
}

export interface Commodity {
    id: string;
    name: string;
    type: 'vegetable' | 'fruit' | 'grain' | 'spice';
    currentPrice: number;
    priceChange24h: number;
    unit: string;
    image: string;
    description: string;
}

export interface ChartPoint {
    date: string;
    actual: number;
    predicted?: number;
    confidence?: number;
}

export interface Prediction {
    id: string;
    commodityId: string;
    userId: string;
    location: string;
    predictedPrice: number;
    priceRange: { min: number; max: number };
    confidence: number;
    period: 'week' | 'fortnight' | 'month' | 'quarter';
    modelUsed: string;
    createdAt: Date;
    chartData: ChartPoint[];
}

export interface PriceAlert {
    id: string;
    userId: string;
    commodityId: string;
    targetPrice: number;
    direction: 'above' | 'below';
    status: 'active' | 'triggered' | 'expired';
    notificationMethod: 'email' | 'sms' | 'inapp';
    createdAt: Date;
}

// ─── Form Types ───────────────────────────────────────────────────────────────

export interface PredictionFormData {
    commodityId: string;
    location: string;
    period: 'week' | 'fortnight' | 'month' | 'quarter';
}

export interface AlertFormData {
    commodityId: string;
    targetPrice: number;
    direction: 'above' | 'below';
    notificationMethod: 'email' | 'sms' | 'inapp';
}

// ─── UI Types ─────────────────────────────────────────────────────────────────

export type CommodityType = 'vegetable' | 'fruit' | 'grain' | 'spice';
export type PredictionPeriod = 'week' | 'fortnight' | 'month' | 'quarter';
export type AlertStatus = 'active' | 'triggered' | 'expired';
export type UserRole = 'farmer' | 'trader' | 'admin';

export interface StatCard {
    label: string;
    value: string | number;
    change?: number;
    icon: string;
}
