import React, { useState } from 'react';
import { Bell, Plus, Trash2, CheckCircle, Clock, XCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAlerts } from '@/hooks/useAlerts';
import { useCommodities } from '@/hooks/useCommodities';
import { NOTIFICATION_METHODS } from '@/constants';
import { formatCurrency, cn } from '@/lib/utils';
import type { AlertStatus, AlertFormData } from '@/types';

const STATUS_CFG: Record<AlertStatus, { icon: React.ReactNode; label: string; cls: string }> = {
    active: { icon: <Bell className="w-3.5 h-3.5" />, label: 'Active', cls: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
    triggered: { icon: <CheckCircle className="w-3.5 h-3.5" />, label: 'Triggered', cls: 'text-amber-700 bg-amber-50 border-amber-200' },
    expired: { icon: <XCircle className="w-3.5 h-3.5" />, label: 'Expired', cls: 'text-slate-500 bg-slate-50 border-slate-200' },
};

const CreateModal: React.FC<{
    onClose: () => void;
    onSave: (d: AlertFormData) => Promise<void>;
    commodities: { id: string; name: string; image: string }[];
}> = ({ onClose, onSave, commodities }) => {
    const [form, setForm] = useState<AlertFormData>({
        commodityId: commodities[0]?.id ?? '',
        targetPrice: 0,
        direction: 'above',
        notificationMethod: 'inapp',
    });
    const [saving, setSaving] = useState(false);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        await onSave(form);
        setSaving(false);
        onClose();
    };

    const inputCls = 'w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-emerald-400 transition-colors';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                className="card w-full max-w-md p-6 shadow-xl">
                <h2 className="text-xl font-bold text-slate-800 mb-5" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    🔔 Create Price Alert
                </h2>
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="text-xs text-slate-500 font-semibold mb-1.5 block">Commodity</label>
                        <select className={inputCls} value={form.commodityId}
                            onChange={e => setForm(f => ({ ...f, commodityId: e.target.value }))}>
                            {commodities.map(c => <option key={c.id} value={c.id}>{c.image} {c.name}</option>)}
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs text-slate-500 font-semibold mb-1.5 block">Target Price (₹)</label>
                            <input type="number" className={inputCls} placeholder="e.g. 50" value={form.targetPrice || ''}
                                onChange={e => setForm(f => ({ ...f, targetPrice: Number(e.target.value) }))} required min={1} />
                        </div>
                        <div>
                            <label className="text-xs text-slate-500 font-semibold mb-1.5 block">Direction</label>
                            <select className={inputCls} value={form.direction}
                                onChange={e => setForm(f => ({ ...f, direction: e.target.value as AlertFormData['direction'] }))}>
                                <option value="above">↑ Price goes above</option>
                                <option value="below">↓ Price goes below</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="text-xs text-slate-500 font-semibold mb-1.5 block">Notify me via</label>
                        <div className="flex gap-2">
                            {NOTIFICATION_METHODS.map(m => (
                                <button key={m.value} type="button"
                                    onClick={() => setForm(f => ({ ...f, notificationMethod: m.value as AlertFormData['notificationMethod'] }))}
                                    className={cn('flex-1 py-2 rounded-xl border text-sm font-medium transition-all',
                                        form.notificationMethod === m.value
                                            ? 'bg-emerald-600 text-white border-emerald-600'
                                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-emerald-300')}>
                                    {m.icon} {m.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose}
                            className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-500 hover:bg-slate-50 transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={saving}
                            className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                            {saving ? 'Saving…' : 'Create Alert'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

const Alerts: React.FC = () => {
    const [tab, setTab] = useState<AlertStatus>('active');
    const [showModal, setShowModal] = useState(false);
    const { alerts, createAlert, deleteAlert, loading } = useAlerts();
    const { commodities } = useCommodities();

    const filtered = alerts.filter(a => a.status === tab);
    const counts: Record<AlertStatus, number> = {
        active: alerts.filter(a => a.status === 'active').length,
        triggered: alerts.filter(a => a.status === 'triggered').length,
        expired: alerts.filter(a => a.status === 'expired').length,
    };

    return (
        <div className="space-y-5 max-w-3xl">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>Price Alerts</h1>
                    <p className="text-sm text-slate-500 mt-1">Get notified when prices hit your targets</p>
                </div>
                <button onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm">
                    <Plus className="w-4 h-4" /> New Alert
                </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
                {(['active', 'triggered', 'expired'] as AlertStatus[]).map(s => (
                    <button key={s} onClick={() => setTab(s)}
                        className={cn('flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all capitalize',
                            tab === s ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
                        {STATUS_CFG[s].icon}
                        {STATUS_CFG[s].label}
                        <span className={cn('text-xs px-1.5 py-0.5 rounded-full ml-0.5 font-bold',
                            tab === s ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500')}>
                            {counts[s]}
                        </span>
                    </button>
                ))}
            </div>

            {/* Alert list */}
            {loading ? (
                <div className="space-y-3">
                    {[1, 2, 3].map(i => <div key={i} className="card h-20 animate-pulse bg-slate-100" />)}
                </div>
            ) : filtered.length === 0 ? (
                <div className="text-center py-16 text-slate-400 card">
                    <Bell className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm font-medium mb-1">No {tab} alerts</p>
                    {tab === 'active' && (
                        <button onClick={() => setShowModal(true)} className="text-xs text-emerald-600 hover:underline">
                            Create your first alert
                        </button>
                    )}
                </div>
            ) : (
                <AnimatePresence>
                    <div className="space-y-3">
                        {filtered.map((alert, i) => {
                            const comm = commodities.find(c => c.id === alert.commodityId);
                            const cfg = STATUS_CFG[alert.status];
                            const notif = NOTIFICATION_METHODS.find(n => n.value === alert.notificationMethod);
                            return (
                                <motion.div key={alert.id}
                                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -20 }} transition={{ delay: i * 0.05 }}
                                    className="card p-4 flex items-center gap-4">
                                    <span className="text-2xl">{comm?.image ?? '🌾'}</span>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-sm font-bold text-slate-800">{comm?.name ?? 'Unknown'}</span>
                                            <span className={cn('flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border font-semibold', cfg.cls)}>
                                                {cfg.icon} {cfg.label}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-500">
                                            {alert.direction === 'above' ? '↑ Above' : '↓ Below'} {formatCurrency(alert.targetPrice)}
                                            {' · '}{notif?.icon} {notif?.label}
                                        </p>
                                    </div>
                                    <div className="text-right text-xs text-slate-400 mr-2">
                                        <Clock className="w-3 h-3 inline mr-1" />
                                        {new Date(alert.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                    </div>
                                    {alert.status === 'active' && (
                                        <button onClick={() => deleteAlert(alert.id)}
                                            className="p-2 rounded-xl text-slate-300 hover:bg-red-50 hover:text-red-500 transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </AnimatePresence>
            )}

            {showModal && (
                <CreateModal onClose={() => setShowModal(false)} onSave={createAlert} commodities={commodities} />
            )}
        </div>
    );
};

export default Alerts;
