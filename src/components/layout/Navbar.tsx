import React from 'react';
import { Bell, Menu, Search } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { useAlerts } from '@/hooks/useAlerts';
import { cn } from '@/lib/utils';

export const Navbar: React.FC = () => {
    const { user, setSidebarOpen, sidebarOpen } = useAppContext();
    const { alerts } = useAlerts();
    const activeAlerts = alerts.filter(a => a.status === 'active').length;
    const initials = user.name.split(' ').map(w => w[0]).join('').toUpperCase();

    return (
        <header className="sticky top-0 z-10 bg-white border-b border-slate-200 px-4 lg:px-6 py-3">
            <div className="flex items-center gap-3">
                {/* Mobile toggle */}
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
                >
                    <Menu className="w-5 h-5" />
                </button>

                {/* Search */}
                <div className="flex-1 max-w-sm relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search commodities..."
                        className={cn(
                            'w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2',
                            'text-sm text-slate-700 placeholder:text-slate-400',
                            'focus:outline-none focus:border-emerald-400 focus:bg-white transition-colors'
                        )}
                    />
                </div>

                <div className="flex items-center gap-2 ml-auto">
                    {/* Live badge */}
                    <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse-dot" />
                        <span className="text-xs text-emerald-700 font-medium">Live</span>
                    </div>

                    {/* Bell */}
                    <button className="relative p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
                        <Bell className="w-5 h-5" />
                        {activeAlerts > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-emerald-500 rounded-full text-white text-xs font-bold flex items-center justify-center">
                                {activeAlerts}
                            </span>
                        )}
                    </button>

                    {/* User avatar */}
                    <div className="flex items-center gap-2 pl-2 border-l border-slate-200 ml-1">
                        <div className="w-8 h-8 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-700">
                            {initials}
                        </div>
                        <div className="hidden sm:block">
                            <p className="text-sm font-semibold text-slate-700 leading-none">{user.name.split(' ')[0]}</p>
                            <p className="text-xs text-slate-400 capitalize mt-0.5">{user.role}</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};
