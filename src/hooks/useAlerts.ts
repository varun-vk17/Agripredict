import { useState, useCallback, useEffect } from 'react';
import type { PriceAlert, AlertFormData } from '@/types';
import { mockApi } from '@/services/mockApi';
import { useAppContext } from '@/context/AppContext';

interface UseAlertsReturn {
    alerts: PriceAlert[];
    loading: boolean;
    error: string | null;
    createAlert: (data: AlertFormData) => Promise<PriceAlert | null>;
    deleteAlert: (id: string) => Promise<void>;
    refetch: () => Promise<void>;
}

/**
 * Hook for managing price alerts: fetch, create, delete.
 */
export function useAlerts(): UseAlertsReturn {
    const { alerts, setAlerts } = useAppContext();
    const [loading, setLoading] = useState(alerts.length === 0);
    const [error, setError] = useState<string | null>(null);

    const refetch = useCallback(async () => {
        setLoading(true);
        try {
            const data = await mockApi.getAlerts();
            setAlerts(data);
        } catch {
            setError('Failed to load alerts.');
        } finally {
            setLoading(false);
        }
    }, [setAlerts]);

    useEffect(() => {
        if (alerts.length === 0) {
            void refetch();
        }
    }, [alerts.length, refetch]);

    const createAlert = useCallback(
        async (data: AlertFormData): Promise<PriceAlert | null> => {
            setLoading(true);
            try {
                const alert = await mockApi.createAlert(data);
                setAlerts((prev) => [alert, ...prev]);
                return alert;
            } catch {
                setError('Failed to create alert.');
                return null;
            } finally {
                setLoading(false);
            }
        },
        [setAlerts]
    );

    const deleteAlert = useCallback(
        async (id: string) => {
            try {
                await mockApi.deleteAlert(id);
                setAlerts((prev) => prev.filter((a) => a.id !== id));
            } catch {
                setError('Failed to delete alert.');
            }
        },
        [setAlerts]
    );

    return { alerts, loading, error, createAlert, deleteAlert, refetch };
}
