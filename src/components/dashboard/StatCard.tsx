import React, { type ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
    label: string;
    value: string | number;
    change?: number;
    icon: ReactNode;
    accent?: 'green' | 'amber' | 'violet' | 'blue';
    subtitle?: string;
}

const ACCENTS = {
    // Stat Card Colors per requirements
    blue: { wrap: 'bg-[var(--color-stat-commodities)] border-blue-200', icon: 'text-blue-600' },
    green: { wrap: 'bg-[var(--color-stat-predictions)] border-emerald-200', icon: 'text-emerald-600' },
    amber: { wrap: 'bg-[var(--color-stat-alerts)] border-amber-200', icon: 'text-amber-600' },
    violet: { wrap: 'bg-[var(--color-stat-confidence)] border-purple-200', icon: 'text-purple-600' },
};

export const StatCard: React.FC<StatCardProps> = ({ label, value, change, icon, accent = 'green', subtitle }) => {
    const A = ACCENTS[accent];
    const isUp = change !== undefined && change > 0;
    const isDown = change !== undefined && change < 0;

    return (
        <div className={cn('rounded-2xl border p-6 flex flex-col', A.wrap, 'shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg')}>
            <div className="flex items-start justify-between mb-4">
                <div className={cn('flex items-center justify-center opacity-80', A.icon)}>
                    {icon}
                </div>
                {change !== undefined && (
                    <span className={cn(
                        'flex items-center gap-1.5 text-sm font-bold px-2.5 py-1 rounded-full',
                        isUp ? 'bg-white text-[#10B981]' :
                            isDown ? 'bg-white text-[#EF4444]' : 'bg-white text-slate-500'
                    )}>
                        {isUp && <TrendingUp className="w-4 h-4" strokeWidth={3} />}
                        {isDown && <TrendingDown className="w-4 h-4" strokeWidth={3} />}
                        {Math.abs(change)}%
                    </span>
                )}
            </div>
            <p className="text-3xl font-bold text-slate-800 mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>{value}</p>
            <p className="text-base text-slate-700 font-medium">{label}</p>
            {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
        </div>
    );
};
