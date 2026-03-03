import React, { useEffect } from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Package, TrendingUp, Bell, BarChart3, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCommodities } from '@/hooks/useCommodities';
import { usePrediction } from '@/hooks/usePrediction';
import { useAlerts } from '@/hooks/useAlerts';
import { useAppContext } from '@/context/AppContext';
import { MarketTicker } from '@/components/dashboard/MarketTicker';
import { StatCard } from '@/components/dashboard/StatCard';
import { CommodityCard } from '@/components/commodity/CommodityCard';
import { formatCurrency } from '@/lib/utils';

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white border border-slate-200 rounded-xl shadow-lg px-3 py-2 text-xs">
            <p className="text-slate-400 mb-1 font-medium">{label}</p>
            {payload.map((e: any) => (
                <p key={e.name} className="font-semibold" style={{ color: e.color }}>
                    {e.name}: {formatCurrency(e.value)}
                </p>
            ))}
        </div>
    );
};

const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
};

const Dashboard: React.FC = () => {
    const { user } = useAppContext();
    const { commodities, loading: cLoading } = useCommodities();
    const { predictions, fetchAll } = usePrediction();
    const { alerts } = useAlerts();

    useEffect(() => { void fetchAll(); }, [fetchAll]);

    const activeAlerts = alerts.filter(a => a.status === 'active').length;
    const topCommodities = commodities.slice(0, 6);

    // Build chart data from first prediction's history
    const chartData = predictions[0]?.chartData
        .filter(p => p.actual)
        .slice(-30)
        .map((p, i) => ({
            date: p.date.slice(5),
            tomato: p.actual,
            onion: predictions[1]?.chartData[i]?.actual ?? p.actual * 0.82,
        })) ?? [];

    return (
        <div className="space-y-8 max-w-7xl">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-wide text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        {greeting()}, {user.name.split(' ')[0]} 👋
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">Here's what's happening in the agricultural markets.</p>
                </div>
                <Link to="/predict"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl text-base font-bold transition-all shadow-md hover:shadow-lg min-h-[44px]">
                    <TrendingUp className="w-5 h-5" />
                    New Prediction
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>

            {/* Market Ticker */}
            <div className="-mx-4 lg:-mx-6 rounded-none overflow-hidden">
                <MarketTicker commodities={commodities} />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: 'Commodities', value: commodities.length, icon: <Package className="w-12 h-12" />, accent: 'blue' as const, change: 4 },
                    { label: 'Predictions Made', value: predictions.length, icon: <BarChart3 className="w-12 h-12" />, accent: 'green' as const, change: 12 },
                    { label: 'Active Alerts', value: activeAlerts, icon: <Bell className="w-12 h-12" />, accent: 'amber' as const },
                    {
                        label: 'Avg Confidence', accent: 'violet' as const, change: 3,
                        icon: <TrendingUp className="w-12 h-12" />,
                        value: predictions.length
                            ? `${Math.round(predictions.reduce((a, p) => a + p.confidence, 0) / predictions.length)}%`
                            : '—',
                    },
                ].map((card, i) => (
                    <motion.div key={card.label}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.07, duration: 0.3 }}>
                        <StatCard {...card} />
                    </motion.div>
                ))}
            </div>

            {/* Chart + Recent Predictions */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                {/* Chart */}
                <div className="xl:col-span-2 card p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-xl tracking-wide font-bold text-slate-800">Price Trends</h2>
                            <p className="text-sm text-slate-500 mt-1">Last 30 days · Tomato vs Onion</p>
                        </div>
                        <div className="flex gap-4 text-sm text-slate-600 font-medium">
                            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" /><span>Tomato</span></span>
                            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-amber-400 inline-block" /><span>Onion</span></span>
                        </div>
                    </div>
                    {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={400}>
                            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gT" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gO" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.2} />
                                        <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 10 }} tickLine={false} axisLine={false} interval={5} />
                                <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `₹${v}`} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey="tomato" name="Tomato" stroke="#10b981" strokeWidth={2} fill="url(#gT)" dot={false} />
                                <Area type="monotone" dataKey="onion" name="Onion" stroke="#f59e0b" strokeWidth={2} fill="url(#gO)" dot={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-[220px] flex items-center justify-center text-slate-300 text-sm">
                            Loading chart…
                        </div>
                    )}
                </div>

                {/* Recent Predictions */}
                <div className="card p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl tracking-wide font-bold text-slate-800">Recent Predictions</h2>
                        <Link to="/predict" className="text-sm text-primary hover:text-primary/80 font-bold">View all →</Link>
                    </div>
                    {predictions.length === 0 ? (
                        <div className="text-center py-10 text-slate-400">
                            <BarChart3 className="w-8 h-8 mx-auto mb-2 opacity-30" />
                            <p className="text-sm mb-2">No predictions yet</p>
                            <Link to="/predict" className="text-xs text-emerald-600 hover:underline">Make your first →</Link>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {predictions.slice(0, 4).map(pred => {
                                const comm = commodities.find(c => c.id === pred.commodityId);
                                return (
                                    <div key={pred.id} className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-xl">
                                        <span className="text-xl">{comm?.image ?? '🌾'}</span>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-slate-700 truncate">{comm?.name ?? 'Commodity'}</p>
                                            <p className="text-xs text-slate-400 capitalize">{pred.period} · {pred.location.split(',')[0]}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-emerald-600">{formatCurrency(pred.predictedPrice)}</p>
                                            <p className="text-xs text-slate-400">{pred.confidence}% sure</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Top Commodities */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl tracking-wide font-bold text-slate-800">Top Commodities</h2>
                    <Link to="/commodities" className="text-sm text-primary hover:text-primary/80 font-bold">View all {commodities.length} →</Link>
                </div>
                {cLoading ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-8">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="card p-6 h-40 animate-pulse bg-slate-100" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-8">
                        {topCommodities.map((c, i) => (
                            <motion.div key={c.id}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}>
                                <CommodityCard commodity={c} />
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
