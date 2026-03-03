import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn, formatCurrency, formatPercent } from '@/lib/utils';
import type { Commodity } from '@/types';

interface MarketTickerProps { commodities: Commodity[] }

export const MarketTicker: React.FC<MarketTickerProps> = ({ commodities }) => {
    if (commodities.length === 0) return null;
    const items = [...commodities, ...commodities];

    return (
        <div className="w-full overflow-hidden bg-primary py-3 relative">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 h-full w-12 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />

            <div className="flex animate-ticker whitespace-nowrap will-change-transform">
                {items.map((c, i) => {
                    const isUp = c.priceChange24h > 0;
                    return (
                        <div key={`${c.id}-${i}`} className="inline-flex items-center gap-3 mx-6 flex-shrink-0">
                            <span className="text-[32px] leading-none block overflow-hidden" style={{ minWidth: '32px' }}>{c.image}</span>
                            <span className="text-base font-bold tracking-wide text-white">{c.name}</span>
                            <span className="text-base font-bold text-primary/20 brightness-200">{formatCurrency(c.currentPrice)}</span>
                            <span className={cn('flex items-center gap-1 text-sm font-bold px-2 py-1 rounded-full',
                                isUp ? 'bg-white/20 text-white' : 'bg-danger/30 text-white')}>
                                {isUp ? <TrendingUp className="w-4 h-4" strokeWidth={3} /> : <TrendingDown className="w-4 h-4" strokeWidth={3} />}
                                {formatPercent(c.priceChange24h)}
                            </span>
                            <span className="text-white/30 ml-1">·</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
