import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext();

export function useToast() {
    return useContext(ToastContext);
}

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const showToast = useCallback((message, type = 'info') => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 3000);
    }, []);

    const removeToast = (id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <ToastContext.Provider value={showToast}>
            {children}
            <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 max-w-md w-full">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={`flex items-center gap-3 p-4 rounded-xl border shadow-2xl animate-in slide-in-from-right fade-in duration-300 bg-[#0f172a] ${toast.type === 'success' ? 'border-green-500/30' :
                                toast.type === 'error' ? 'border-red-500/30' : 'border-indigo-500/30'
                            }`}
                    >
                        <div className={`p-2 rounded-lg ${toast.type === 'success' ? 'bg-green-500/10 text-green-400' :
                                toast.type === 'error' ? 'bg-red-500/10 text-red-500' : 'bg-indigo-500/10 text-indigo-400'
                            }`}>
                            {toast.type === 'success' ? <CheckCircle size={18} /> :
                                toast.type === 'error' ? <AlertCircle size={18} /> : <Info size={18} />}
                        </div>
                        <p className="flex-1 text-sm font-semibold text-slate-200">{toast.message}</p>
                        <button
                            onClick={() => removeToast(toast.id)}
                            className="text-slate-500 hover:text-white transition-colors"
                        >
                            <X size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}
