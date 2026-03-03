import React, { useState } from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { TrendingUp, ChevronRight, CheckCircle, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { useCommodities } from '@/hooks/useCommodities';
import { usePrediction } from '@/hooks/usePrediction';
import { PREDICTION_PERIODS, MOCK_LOCATIONS } from '@/constants';
import { formatCurrency, getConfidenceColor, cn } from '@/lib/utils';
import type { PredictionFormData, Prediction } from '@/types';

const STEPS = ['Pick a Commodity', 'Pick a Location', 'Choose Period', 'Review & Predict'];

const StepBar: React.FC<{ step: number }> = ({ step }) => (
    <div className="flex items-center gap-2 mb-8">
        {STEPS.map((label, i) => (
            <React.Fragment key={i}>
                <div className="flex flex-col items-center gap-1">
                    <div className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all',
                        i < step ? 'bg-emerald-600 border-emerald-600 text-white' :
                            i === step ? 'bg-white border-emerald-500 text-emerald-600' :
                                'bg-white border-slate-200 text-slate-400'
                    )}>
                        {i < step ? <CheckCircle className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className={cn('text-xs hidden sm:block', i === step ? 'text-emerald-600 font-semibold' : 'text-slate-400')}>{label}</span>
                </div>
                {i < STEPS.length - 1 && (
                    <div className={cn('flex-1 h-0.5 mb-4 transition-colors', i < step ? 'bg-emerald-500' : 'bg-slate-200')} />
                )}
            </React.Fragment>
        ))}
    </div>
);

const PredictionResult: React.FC<{ prediction: Prediction; commodity: { name: string; image: string; unit: string }; onReset: () => void }> = ({
    prediction, commodity, onReset,
}) => {
    const historyEnd = prediction.chartData.findIndex(p => p.predicted !== undefined);
    return (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
            {/* Summary card */}
            <div className="card p-6 text-center">
                <div className="text-5xl mb-3">{commodity.image}</div>
                <h2 className="text-xl font-bold text-slate-800 mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    {commodity.name} — Predicted Price
                </h2>
                <p className="text-sm text-slate-400 mb-5 capitalize">{prediction.location} · {prediction.period} forecast</p>
                <div className="text-5xl font-bold text-emerald-600 mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    {formatCurrency(prediction.predictedPrice)}
                </div>
                <p className="text-sm text-slate-400">per {commodity.unit}</p>

                <div className="flex items-center justify-center gap-10 mt-6 pt-5 border-t border-slate-100">
                    <div>
                        <p className="text-xs text-slate-400 mb-1">Min</p>
                        <p className="text-lg font-bold text-slate-700">{formatCurrency(prediction.priceRange.min)}</p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-400 mb-1">Confidence</p>
                        <p className={cn('text-3xl font-bold', getConfidenceColor(prediction.confidence))} style={{ fontFamily: 'Outfit, sans-serif' }}>
                            {prediction.confidence}%
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-400 mb-1">Max</p>
                        <p className="text-lg font-bold text-slate-700">{formatCurrency(prediction.priceRange.max)}</p>
                    </div>
                </div>
                <p className="text-xs text-slate-300 mt-3">Model: {prediction.modelUsed}</p>
            </div>

            {/* Chart */}
            <div className="card p-5">
                <h3 className="text-sm font-bold text-slate-700 mb-4">Price Forecast Chart</h3>
                <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={prediction.chartData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                        <defs>
                            <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="gp" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.2} />
                                <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 10 }} tickLine={false} axisLine={false} interval={7} />
                        <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `₹${v}`} />
                        <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 12 }} />
                        {historyEnd >= 0 && (
                            <ReferenceLine x={prediction.chartData[historyEnd]?.date} stroke="#cbd5e1" strokeDasharray="4 3"
                                label={{ value: 'Today', fill: '#94a3b8', fontSize: 10 }} />
                        )}
                        <Area type="monotone" dataKey="actual" name="Actual" stroke="#10b981" strokeWidth={2} fill="url(#ga)" dot={false} />
                        <Area type="monotone" dataKey="predicted" name="Predicted" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 4" fill="url(#gp)" dot={false} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <button onClick={onReset}
                className="text-sm text-emerald-600 hover:text-emerald-500 font-medium transition-colors">
                ← Make another prediction
            </button>
        </motion.div>
    );
};

const Predictions: React.FC = () => {
    const [step, setStep] = useState(0);
    const [submitting, setSubmitting] = useState(false);
    const [result, setResult] = useState<Prediction | null>(null);
    const { commodities } = useCommodities();
    const { predict, error } = usePrediction();

    const { handleSubmit, watch, setValue } = useForm<PredictionFormData>({
        defaultValues: { commodityId: '', location: '', period: 'month' },
    });
    const vals = watch();
    const selectedComm = commodities.find(c => c.id === vals.commodityId);

    const onSubmit = async (data: PredictionFormData) => {
        setSubmitting(true);
        const pred = await predict(data.commodityId, data.location, data.period);
        setSubmitting(false);
        if (pred) setResult(pred);
    };

    if (result && selectedComm) {
        return (
            <div className="max-w-2xl mx-auto">
                <div className="mb-5">
                    <h1 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>Prediction Results</h1>
                </div>
                <PredictionResult prediction={result} commodity={selectedComm} onReset={() => { setResult(null); setStep(0); }} />
            </div>
        );
    }

    const steps = [
        // Step 0: Commodity
        <div key="s0" className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-80 overflow-y-auto pr-1">
            {commodities.map(c => (
                <button key={c.id} type="button"
                    onClick={() => { setValue('commodityId', c.id); setStep(1); }}
                    className={cn('p-3 rounded-xl border text-left transition-all hover:-translate-y-0.5',
                        vals.commodityId === c.id
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-200')}>
                    <span className="text-2xl block mb-1">{c.image}</span>
                    <span className="text-sm font-semibold block">{c.name}</span>
                    <span className="text-xs text-slate-400 capitalize">{c.type}</span>
                </button>
            ))}
        </div>,

        // Step 1: Location
        <div key="s1" className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-80 overflow-y-auto pr-1">
            {MOCK_LOCATIONS.map(loc => (
                <button key={loc} type="button"
                    onClick={() => { setValue('location', loc); setStep(2); }}
                    className={cn('p-3 rounded-xl border text-left text-sm flex items-center gap-2 transition-all',
                        vals.location === loc
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-200')}>
                    <span>📍</span> {loc}
                </button>
            ))}
        </div>,

        // Step 2: Period
        <div key="s2" className="grid grid-cols-2 gap-4">
            {PREDICTION_PERIODS.map(p => (
                <button key={p.value} type="button"
                    onClick={() => { setValue('period', p.value); setStep(3); }}
                    className={cn('p-5 rounded-xl border text-left transition-all hover:-translate-y-1',
                        vals.period === p.value
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-200')}>
                    <TrendingUp className="w-5 h-5 mb-2 text-emerald-400" />
                    <span className="text-base font-bold block">{p.label}</span>
                    <span className="text-xs text-slate-400">{p.days} day forecast</span>
                </button>
            ))}
        </div>,

        // Step 3: Review
        <div key="s3" className="space-y-3">
            {[
                { label: 'Commodity', value: `${selectedComm?.image ?? ''} ${selectedComm?.name ?? '—'}` },
                { label: 'Location', value: vals.location || '—' },
                { label: 'Period', value: PREDICTION_PERIODS.find(p => p.value === vals.period)?.label ?? '—' },
                { label: 'AI Model', value: 'LSTM + XGBoost Ensemble v2.1' },
            ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between py-3 border-b border-slate-100">
                    <span className="text-sm text-slate-500">{label}</span>
                    <span className="text-sm font-semibold text-slate-800">{value}</span>
                </div>
            ))}
            {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
        </div>,
    ];

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>Price Prediction</h1>
                <p className="text-sm text-slate-500 mt-1">AI-powered price forecasting for your crops</p>
            </div>

            <div className="card p-6">
                <StepBar step={step} />

                <form onSubmit={handleSubmit(onSubmit)}>
                    <AnimatePresence mode="wait">
                        <motion.div key={step}
                            initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}
                            transition={{ duration: 0.18 }}>
                            {steps[step]}
                        </motion.div>
                    </AnimatePresence>

                    <div className="flex justify-between mt-8 pt-5 border-t border-slate-100">
                        <button type="button" onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
                            className="px-4 py-2 rounded-xl text-sm text-slate-500 border border-slate-200 hover:border-slate-300 disabled:opacity-40 transition-colors">
                            ← Back
                        </button>

                        {step < STEPS.length - 1 ? (
                            <button type="button" onClick={() => setStep(s => s + 1)}
                                disabled={(step === 0 && !vals.commodityId) || (step === 1 && !vals.location)}
                                className="flex items-center gap-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white rounded-xl text-sm font-semibold transition-colors">
                                Next <ChevronRight className="w-4 h-4" />
                            </button>
                        ) : (
                            <button type="submit" disabled={submitting}
                                className="flex items-center gap-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white rounded-xl text-sm font-semibold transition-colors">
                                {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Predicting…</> : <><TrendingUp className="w-4 h-4" /> Get Prediction</>}
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Predictions;
