import React, { useState } from 'react';
import { Search, Grid3X3, List } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCommodities } from '@/hooks/useCommodities';
import { CommodityCard } from '@/components/commodity/CommodityCard';
import { formatCurrency, formatPercent, cn } from '@/lib/utils';
import type { CommodityType } from '@/types';
import { COMMODITY_TYPES } from '@/constants';

type ViewMode = 'grid' | 'list';

const Commodities: React.FC = () => {
    const { commodities, loading } = useCommodities();
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<CommodityType | 'all'>('all');
    const [view, setView] = useState<ViewMode>('grid');

    const filtered = commodities.filter(c => {
        const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === 'all' || c.type === filter;
        return matchSearch && matchFilter;
    });

    return (
        <div className="space-y-5 max-w-7xl">
            <div>
                <h1 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>Commodities</h1>
                <p className="text-sm text-slate-500 mt-1">Live prices for {commodities.length} agricultural commodities</p>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text" placeholder="Search…" value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 transition-colors w-56"
                    />
                </div>

                {/* Type chips */}
                <div className="flex gap-2 flex-wrap">
                    {[{ value: 'all', label: 'All' }, ...COMMODITY_TYPES].map(t => (
                        <button key={t.value} onClick={() => setFilter(t.value as CommodityType | 'all')}
                            className={cn('px-3 py-2 rounded-xl text-xs font-semibold border transition-all',
                                filter === t.value
                                    ? 'bg-emerald-600 text-white border-emerald-600'
                                    : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300 hover:text-emerald-700')}>
                            {t.label}
                        </button>
                    ))}
                </div>

                {/* View toggle */}
                <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 ml-auto">
                    <button onClick={() => setView('grid')}
                        className={cn('p-1.5 rounded-lg transition-all', view === 'grid' ? 'bg-slate-100 text-slate-700' : 'text-slate-400')}>
                        <Grid3X3 className="w-4 h-4" />
                    </button>
                    <button onClick={() => setView('list')}
                        className={cn('p-1.5 rounded-lg transition-all', view === 'list' ? 'bg-slate-100 text-slate-700' : 'text-slate-400')}>
                        <List className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <p className="text-xs text-slate-400">
                Showing <strong className="text-slate-600">{filtered.length}</strong> of {commodities.length} commodities
            </p>

            {/* Content */}
            <AnimatePresence mode="wait">
                {loading ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {Array.from({ length: 8 }).map((_, i) => <div key={i} className="card h-44 animate-pulse bg-slate-100" />)}
                    </div>
                ) : view === 'grid' ? (
                    <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filtered.map((c, i) => (
                            <motion.div key={c.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                                <CommodityCard commodity={c} />
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="card overflow-hidden">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-slate-100 text-left bg-slate-50">
                                    <th className="px-4 py-3 text-xs text-slate-500 font-semibold">Commodity</th>
                                    <th className="px-4 py-3 text-xs text-slate-500 font-semibold">Type</th>
                                    <th className="px-4 py-3 text-xs text-slate-500 font-semibold text-right">Price</th>
                                    <th className="px-4 py-3 text-xs text-slate-500 font-semibold text-right">24h Change</th>
                                    <th className="px-4 py-3 text-xs text-slate-500 font-semibold">Unit</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(c => (
                                    <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                                        <td className="px-4 py-3">
                                            <span className="flex items-center gap-2.5">
                                                <span className="text-xl">{c.image}</span>
                                                <span className="font-semibold text-slate-700">{c.name}</span>
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="capitalize text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{c.type}</span>
                                        </td>
                                        <td className="px-4 py-3 text-right font-bold text-slate-800">{formatCurrency(c.currentPrice)}</td>
                                        <td className={cn('px-4 py-3 text-right text-xs font-bold',
                                            c.priceChange24h > 0 ? 'text-emerald-600' : 'text-red-500')}>
                                            {formatPercent(c.priceChange24h)}
                                        </td>
                                        <td className="px-4 py-3 text-slate-400 text-xs">/ {c.unit}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Commodities;
