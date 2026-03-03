// ─── App Constants ────────────────────────────────────────────────────────────

export const APP_NAME = 'AgriPredict';
export const APP_VERSION = '1.0.0';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001/api';

export const COMMODITY_TYPES = [
    { value: 'vegetable', label: 'Vegetables' },
    { value: 'fruit', label: 'Fruits' },
    { value: 'grain', label: 'Grains' },
    { value: 'spice', label: 'Spices' },
] as const;

export const PREDICTION_PERIODS = [
    { value: 'week', label: '1 Week', days: 7 },
    { value: 'fortnight', label: '2 Weeks', days: 14 },
    { value: 'month', label: '1 Month', days: 30 },
    { value: 'quarter', label: '3 Months', days: 90 },
] as const;

export const NOTIFICATION_METHODS = [
    { value: 'email', label: 'Email', icon: '📧' },
    { value: 'sms', label: 'SMS', icon: '📱' },
    { value: 'inapp', label: 'In-App', icon: '🔔' },
] as const;

export const USER_ROLES = {
    farmer: { label: 'Farmer', color: 'emerald' },
    trader: { label: 'Trader', color: 'amber' },
    admin: { label: 'Administrator', color: 'violet' },
} as const;

export const NAV_LINKS = [
    { path: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
    { path: '/commodities', label: 'Commodities', icon: 'Wheat' },
    { path: '/predict', label: 'Predict', icon: 'TrendingUp' },
    { path: '/alerts', label: 'Alerts', icon: 'Bell' },
    { path: '/profile', label: 'Profile', icon: 'User' },
] as const;

export const CONFIDENCE_THRESHOLDS = {
    HIGH: 80,
    MEDIUM: 60,
    LOW: 0,
} as const;

export const CHART_COLORS = {
    actual: '#22c55e',
    predicted: '#f59e0b',
    confidence: '#6366f1',
    primary: '#10b981',
    secondary: '#f59e0b',
} as const;

export const MOCK_LOCATIONS = [
    'Mumbai, Maharashtra',
    'Delhi, NCT',
    'Bangalore, Karnataka',
    'Chennai, Tamil Nadu',
    'Hyderabad, Telangana',
    'Pune, Maharashtra',
    'Ahmedabad, Gujarat',
    'Kolkata, West Bengal',
    'Jaipur, Rajasthan',
    'Lucknow, Uttar Pradesh',
] as const;
