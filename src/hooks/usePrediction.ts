import { useState, useCallback } from 'react';
import type { Prediction, PredictionPeriod } from '@/types';
import { mockApi } from '@/services/mockApi';
import { useAppContext } from '@/context/AppContext';

interface UsePredictionReturn {
    predictions: Prediction[];
    loading: boolean;
    error: string | null;
    latestPrediction: Prediction | null;
    predict: (commodityId: string, location: string, period: PredictionPeriod) => Promise<Prediction | null>;
    fetchAll: () => Promise<void>;
}

/**
 * Hook for running predictions and managing prediction state.
 */
export function usePrediction(): UsePredictionReturn {
    const { predictions, setPredictions } = useAppContext();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [latestPrediction, setLatestPrediction] = useState<Prediction | null>(null);

    const predict = useCallback(
        async (
            commodityId: string,
            location: string,
            period: PredictionPeriod
        ): Promise<Prediction | null> => {
            setLoading(true);
            setError(null);
            try {
                const result = await mockApi.createPrediction(commodityId, location, period);
                if (result) {
                    setPredictions((prev) => [result, ...prev]);
                    setLatestPrediction(result);
                }
                return result;
            } catch {
                setError('Prediction failed. Please try again.');
                return null;
            } finally {
                setLoading(false);
            }
        },
        [setPredictions]
    );

    const fetchAll = useCallback(async () => {
        setLoading(true);
        try {
            const data = await mockApi.getPredictions();
            setPredictions(data);
        } catch {
            setError('Failed to load predictions.');
        } finally {
            setLoading(false);
        }
    }, [setPredictions]);

    return { predictions, loading, error, latestPrediction, predict, fetchAll };
}
