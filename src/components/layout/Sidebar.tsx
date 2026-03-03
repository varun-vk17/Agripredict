import React from 'react';
import {
    LayoutDashboard, Wheat, TrendingUp, Bell, Menu, X, ChevronRight, Leaf,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

const NAV_ITEMS = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/commodities', icon: Wheat, label: 'Commodities' },
    { to: '/predict', icon: TrendingUp, label: 'Predict' },
    { to: '/alerts', icon: Bell, label: 'Alerts' },
] as const;

export const Sidebar: React.FC = () => {
    const { sidebarOpen, setSidebarOpen } = useAppContext();

    return (
        <>
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-20 bg-black/30 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside className={cn(
                'fixed top-0 left-0 z-30 h-full flex flex-col transition-all duration-300',
                'bg-white border-r border-slate-200 shadow-sm',
                sidebarOpen ? 'w-[280px]' : 'w-16',
                'lg:relative lg:z-auto'
            )}>

                {/* Logo */}
                <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-100">
                    <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center">
                        <Leaf className="w-5 h-5 text-emerald-600" />
                    </div>
                    {sidebarOpen && (
                        <div>
                            <p className="text-base font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>AgriPredict</p>
                            <p className="text-sm text-slate-400">Price Intelligence</p>
                        </div>
                    )}
                </div>

                {/* Nav */}
                <nav className="flex-1 py-3 space-y-0.5 overflow-y-auto">
                    {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/'}
                            className={({ isActive }) => cn(
                                'flex items-center gap-3 mx-2 px-3 py-3 rounded-xl text-base font-medium transition-all group relative',
                                isActive
                                    ? 'bg-primary/10 text-primary border-l-4 border-l-primary'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                            )}
                        >
                            {({ isActive }) => (
                                <>
                                    <Icon className={cn('w-6 h-6 flex-shrink-0', isActive ? 'text-primary' : 'text-slate-400 group-hover:text-slate-600')} />
                                    {sidebarOpen && <span>{label}</span>}
                                    {sidebarOpen && isActive && <ChevronRight className="ml-auto w-4 h-4 text-primary" />}
                                    {/* Tooltip for collapsed */}
                                    {!sidebarOpen && (
                                        <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-slate-800 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-lg">
                                            {label}
                                        </div>
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Collapse toggle */}
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="hidden lg:flex items-center justify-center m-3 p-2.5 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
                >
                    {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
            </aside>
        </>
    );
};
