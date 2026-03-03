import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, PriceAlert, Commodity, Prediction } from '@/types';
import { MOCK_USER } from '@/services/mockApi';

interface AppContextValue {
    user: User;
    commodities: Commodity[];
    setCommodities: React.Dispatch<React.SetStateAction<Commodity[]>>;
    predictions: Prediction[];
    setPredictions: React.Dispatch<React.SetStateAction<Prediction[]>>;
    alerts: PriceAlert[];
    setAlerts: React.Dispatch<React.SetStateAction<PriceAlert[]>>;
    sidebarOpen: boolean;
    setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const AppContext = createContext<AppContextValue | null>(null);

interface AppProviderProps {
    children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
    const [user] = useState<User>(MOCK_USER);
    const [commodities, setCommodities] = useState<Commodity[]>([]);
    const [predictions, setPredictions] = useState<Prediction[]>([]);
    const [alerts, setAlerts] = useState<PriceAlert[]>([]);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <AppContext.Provider
            value={{
                user,
                commodities,
                setCommodities,
                predictions,
                setPredictions,
                alerts,
                setAlerts,
                sidebarOpen,
                setSidebarOpen,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

/**
 * Hook to consume the AgriPredict app context.
 * Must be used within <AppProvider>.
 */
export function useAppContext(): AppContextValue {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useAppContext must be used within <AppProvider>');
    return ctx;
}
