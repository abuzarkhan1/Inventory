import React from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';

export default function ConfirmModal({ isOpen, onClose, onConfirm, title, message, loading }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <div className="glass-panel w-full max-w-sm rounded-3xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-8 text-center">
                    <div className="inline-flex items-center justify-center p-4 bg-red-500/10 text-red-400 rounded-2xl mb-6">
                        <AlertTriangle size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
                    <p className="text-gray-400">{message}</p>
                </div>

                <div className="flex p-4 gap-3 bg-white/5">
                    <button
                        onClick={onClose}
                        className="flex-1 glass-button border-white/10 hover:bg-white/5"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className="flex-1 bg-red-500/80 hover:bg-red-500 text-white font-semibold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="animate-spin" size={18} /> : 'Delete'}
                    </button>
                </div>
            </div>
        </div>
    );
}
