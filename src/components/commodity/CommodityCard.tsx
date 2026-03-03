import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn, formatCurrency, formatPercent } from '@/lib/utils';
import type { Commodity } from '@/types';

interface CommodityCardProps {
    commodity: Commodity;
    onClick?: () => void;
}

const TYPE_STYLES: Record<string, string> = {
    vegetable: 'text-green-700 bg-green-50 border-green-200',
    fruit: 'text-orange-700 bg-orange-50 border-orange-200',
    grain: 'text-amber-700 bg-amber-50 border-amber-200',
    spice: 'text-red-700 bg-red-50 border-red-200',
};

export const CommodityCard: React.FC<CommodityCardProps> = ({ commodity, onClick }) => {
    const isUp = commodity.priceChange24h > 0;
    const isDown = commodity.priceChange24h < 0;

    return (
        <div
            onClick={onClick}
            className="card p-6 cursor-pointer"
        >
            {/* Top: emoji + name + type */}
            <div className="flex items-center gap-4 mb-4">
                <span className="text-[64px] leading-none block overflow-hidden" style={{ minWidth: '64px' }}>{commodity.image}</span>
                <div className="min-w-0">
                    <p className="text-lg font-bold tracking-wide text-slate-800 truncate">{commodity.name}</p>
                    <span className={cn('inline-block text-xs px-2.5 py-1 mt-1 rounded-full border font-bold capitalize', TYPE_STYLES[commodity.type])}>
                        {commodity.type}
                    </span>
                </div>
            </div>

            {/* Price */}
            <p className="text-2xl font-bold text-slate-900 mb-2">
                {formatCurrency(commodity.currentPrice)}
                <span className="text-sm text-slate-400 font-normal ml-1">/ {commodity.unit}</span>
            </p>

            {/* 24h change */}
            <div className={cn(
                'flex items-center gap-1.5 text-base font-bold',
                isUp ? 'text-secondary' : isDown ? 'text-danger' : 'text-slate-400'
            )}>
                {isUp && <TrendingUp className="w-5 h-5 flex-shrink-0" strokeWidth={3} />}
                {isDown && <TrendingDown className="w-5 h-5 flex-shrink-0" strokeWidth={3} />}
                {!isUp && !isDown && <Minus className="w-5 h-5 flex-shrink-0" strokeWidth={3} />}
                <span>{formatPercent(commodity.priceChange24h)}</span>
                <span className="text-slate-500 font-medium text-sm">24h</span>
            </div>
        </div>
    );
};
