import type { Commodity, Prediction, PriceAlert, User } from '@/types';
import { generateHistoricalData, generatePredictedData, sleep } from '@/lib/utils';

// ─── Mock User ────────────────────────────────────────────────────────────────

export const MOCK_USER: User = {
    id: 'usr-001',
    email: 'rajan.sharma@agri.in',
    name: 'Rajan Sharma',
    role: 'farmer',
    location: 'Pune, Maharashtra',
    profileImage: undefined,
    preferences: {
        defaultCurrency: 'INR',
        notificationMethod: 'inapp',
        preferredLanguage: 'en',
        darkMode: true,
    },
};

// ─── Mock Commodities ─────────────────────────────────────────────────────────

export const MOCK_COMMODITIES: Commodity[] = [
    {
        id: 'com-001',
        name: 'Tomato',
        type: 'vegetable',
        currentPrice: 42.5,
        priceChange24h: 5.2,
        unit: 'kg',
        image: '🍅',
        description: 'Fresh red tomatoes from Maharashtra. High demand in metro cities.',
    },
    {
        id: 'com-002',
        name: 'Potato',
        type: 'vegetable',
        currentPrice: 18.0,
        priceChange24h: -2.1,
        unit: 'kg',
        image: '🥔',
        description: 'Agra white potatoes. Stable year-round commodity.',
    },
    {
        id: 'com-003',
        name: 'Onion',
        type: 'vegetable',
        currentPrice: 35.0,
        priceChange24h: 8.4,
        unit: 'kg',
        image: '🧅',
        description: 'Nasik red onions. High seasonal volatility.',
    },
    {
        id: 'com-004',
        name: 'Mango',
        type: 'fruit',
        currentPrice: 120.0,
        priceChange24h: 3.7,
        unit: 'kg',
        image: '🥭',
        description: 'Alphonso mangoes from Ratnagiri. Premium segment.',
    },
    {
        id: 'com-005',
        name: 'Banana',
        type: 'fruit',
        currentPrice: 55.0,
        priceChange24h: -1.5,
        unit: 'dozen',
        image: '🍌',
        description: 'Cavendish bananas from Kerala. Stable demand.',
    },
    {
        id: 'com-006',
        name: 'Wheat',
        type: 'grain',
        currentPrice: 28.5,
        priceChange24h: 0.8,
        unit: 'kg',
        image: '🌾',
        description: 'Punjab HD-2967 wheat. Government MSP protected.',
    },
    {
        id: 'com-007',
        name: 'Rice',
        type: 'grain',
        currentPrice: 45.0,
        priceChange24h: 1.2,
        unit: 'kg',
        image: '🍚',
        description: 'Basmati 1121 from Haryana. Export quality.',
    },
    {
        id: 'com-008',
        name: 'Turmeric',
        type: 'spice',
        currentPrice: 185.0,
        priceChange24h: -4.3,
        unit: 'kg',
        image: '🟡',
        description: 'Erode yellow turmeric. High curcumin content.',
    },
    {
        id: 'com-009',
        name: 'Chilli',
        type: 'spice',
        currentPrice: 165.0,
        priceChange24h: 6.8,
        unit: 'kg',
        image: '🌶️',
        description: 'Guntur red chilli. Domestic & export market.',
    },
    {
        id: 'com-010',
        name: 'Apple',
        type: 'fruit',
        currentPrice: 220.0,
        priceChange24h: 2.1,
        unit: 'kg',
        image: '🍎',
        description: 'Himachali Royal Delicious apples from Shimla.',
    },
    {
        id: 'com-011',
        name: 'Cauliflower',
        type: 'vegetable',
        currentPrice: 30.0,
        priceChange24h: -3.5,
        unit: 'kg',
        image: '🥦',
        description: 'White cauliflower from Punjab. Winter crop.',
    },
    {
        id: 'com-012',
        name: 'Cardamom',
        type: 'spice',
        currentPrice: 1800.0,
        priceChange24h: 1.9,
        unit: 'kg',
        image: '🌿',
        description: 'Kerala green cardamom. Premium spice with consistent demand.',
    },
];

// ─── Mock Predictions ─────────────────────────────────────────────────────────

function buildPrediction(
    id: string,
    commodityId: string,
    location: string,
    basePrice: number,
    period: Prediction['period']
): Prediction {
    const periodDays: Record<Prediction['period'], number> = {
        week: 7,
        fortnight: 14,
        month: 30,
        quarter: 90,
    };
    const days = periodDays[period];
    const historical = generateHistoricalData(basePrice, 30);
    const predicted = generatePredictedData(basePrice, days, 1.03);
    const lastActual = historical[historical.length - 1].actual;

    const chartData = [
        ...historical.map((p) => ({ date: p.date, actual: p.actual })),
        ...predicted.map((p) => ({
            date: p.date,
            predicted: p.predicted,
            confidence: p.confidence,
        })),
    ];

    const predictedPrice = predicted[predicted.length - 1].predicted;
    const confidence = Math.round(70 + Math.random() * 25);

    return {
        id,
        commodityId,
        userId: 'usr-001',
        location,
        predictedPrice,
        priceRange: {
            min: Math.round(predictedPrice * 0.9),
            max: Math.round(predictedPrice * 1.1),
        },
        confidence,
        period,
        modelUsed: 'LSTM + XGBoost Ensemble v2.1',
        createdAt: new Date(Date.now() - Math.random() * 7 * 86400000),
        chartData,
    };
}

export const MOCK_PREDICTIONS: Prediction[] = [
    buildPrediction('pred-001', 'com-001', 'Pune, Maharashtra', 42.5, 'month'),
    buildPrediction('pred-002', 'com-003', 'Nasik, Maharashtra', 35.0, 'week'),
    buildPrediction('pred-003', 'com-006', 'Ludhiana, Punjab', 28.5, 'quarter'),
    buildPrediction('pred-004', 'com-008', 'Erode, Tamil Nadu', 185.0, 'fortnight'),
];

// ─── Mock Alerts ──────────────────────────────────────────────────────────────

export const MOCK_ALERTS: PriceAlert[] = [
    {
        id: 'alert-001',
        userId: 'usr-001',
        commodityId: 'com-001',
        targetPrice: 50,
        direction: 'above',
        status: 'active',
        notificationMethod: 'inapp',
        createdAt: new Date(Date.now() - 2 * 86400000),
    },
    {
        id: 'alert-002',
        userId: 'usr-001',
        commodityId: 'com-003',
        targetPrice: 30,
        direction: 'below',
        status: 'triggered',
        notificationMethod: 'email',
        createdAt: new Date(Date.now() - 5 * 86400000),
    },
    {
        id: 'alert-003',
        userId: 'usr-001',
        commodityId: 'com-008',
        targetPrice: 200,
        direction: 'above',
        status: 'active',
        notificationMethod: 'sms',
        createdAt: new Date(Date.now() - 1 * 86400000),
    },
    {
        id: 'alert-004',
        userId: 'usr-001',
        commodityId: 'com-006',
        targetPrice: 25,
        direction: 'below',
        status: 'expired',
        notificationMethod: 'inapp',
        createdAt: new Date(Date.now() - 14 * 86400000),
    },
];

// ─── Mock API Functions ───────────────────────────────────────────────────────

/** Simulates a network request latency. */
async function fakeRequest<T>(data: T, latencyMs = 600): Promise<T> {
    await sleep(latencyMs);
    return data;
}

export const mockApi = {
    // User
    getUser: () => fakeRequest(MOCK_USER, 300),

    // Commodities
    getCommodities: () => fakeRequest(MOCK_COMMODITIES),
    getCommodity: (id: string) =>
        fakeRequest(MOCK_COMMODITIES.find((c) => c.id === id) ?? null, 300),

    // Predictions
    getPredictions: () => fakeRequest(MOCK_PREDICTIONS),
    getPrediction: (id: string) =>
        fakeRequest(MOCK_PREDICTIONS.find((p) => p.id === id) ?? null, 300),
    createPrediction: (commodityId: string, location: string, period: Prediction['period']) => {
        const commodity = MOCK_COMMODITIES.find((c) => c.id === commodityId);
        if (!commodity) return fakeRequest(null, 400);
        const pred = buildPrediction(
            `pred-${Date.now()}`,
            commodityId,
            location,
            commodity.currentPrice,
            period
        );
        MOCK_PREDICTIONS.unshift(pred);
        return fakeRequest(pred, 1500);
    },

    // Alerts
    getAlerts: () => fakeRequest(MOCK_ALERTS),
    createAlert: (data: Omit<PriceAlert, 'id' | 'userId' | 'createdAt' | 'status'>) => {
        const alert: PriceAlert = {
            ...data,
            id: `alert-${Date.now()}`,
            userId: 'usr-001',
            status: 'active',
            createdAt: new Date(),
        };
        MOCK_ALERTS.unshift(alert);
        return fakeRequest(alert, 500);
    },
    deleteAlert: (id: string) => {
        const idx = MOCK_ALERTS.findIndex((a) => a.id === id);
        if (idx !== -1) MOCK_ALERTS.splice(idx, 1);
        return fakeRequest({ success: true }, 300);
    },
};
