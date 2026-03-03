import { useState, useEffect, useCallback } from 'react';
import type { Commodity } from '@/types';
import { mockApi } from '@/services/mockApi';
import { useAppContext } from '@/context/AppContext';

interface UseCommoditiesReturn {
    commodities: Commodity[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

/**
 * Hook that fetches commodities from the mock API and syncs to app context.
 */
export function useCommodities(): UseCommoditiesReturn {
    const { commodities, setCommodities } = useAppContext();
    const [loading, setLoading] = useState(commodities.length === 0);
    const [error, setError] = useState<string | null>(null);

    const refetch = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await mockApi.getCommodities();
            setCommodities(data);
        } catch {
            setError('Failed to load commodities. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [setCommodities]);

    useEffect(() => {
        if (commodities.length === 0) {
            void refetch();
        }
    }, [commodities.length, refetch]);

    return { commodities, loading, error, refetch };
}
