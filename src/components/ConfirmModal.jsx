import React from 'react';
import { OctagonAlert, Loader2 } from 'lucide-react';

export default function ConfirmModal({ isOpen, onClose, onConfirm, title, message, loading }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="surface-card w-full max-w-sm rounded-2xl overflow-hidden animate-in zoom-in-95 duration-200 shadow-2xl shadow-black/50">
                <div className="p-8 text-center bg-slate-900/20">
                    <div className="inline-flex items-center justify-center p-4 bg-red-500/10 text-red-500 rounded-2xl mb-6 ring-1 ring-red-500/20">
                        <OctagonAlert size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">{title}</h2>
                    <p className="text-slate-400 font-medium leading-relaxed">{message}</p>
                </div>

                <div className="flex p-4 gap-3 bg-white/[0.02] border-t border-white/5">
                    <button
                        onClick={onClose}
                        className="flex-1 btn-secondary text-sm py-2"
                    >
                        Go Back
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className="flex-1 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-red-900/30"
                    >
                        {loading ? <Loader2 className="animate-spin" size={18} /> : 'Delete Item'}
                    </button>
                </div>
            </div>
        </div>
    );
}
