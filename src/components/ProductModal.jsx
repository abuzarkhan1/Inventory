import React, { useState, useEffect } from 'react';
import { X, Loader2, Save, Package } from 'lucide-react';

export default function ProductModal({ isOpen, onClose, onSave, product }) {
    const [formData, setFormData] = useState({
        name: '',
        quantity: '',
        price: ''
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || '',
                quantity: product.quantity || '',
                price: product.price || ''
            });
        } else {
            setFormData({ name: '', quantity: '', price: '' });
        }
    }, [product, isOpen]);

    if (!isOpen) return null;

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            setLoading(true);
            await onSave({
                ...formData,
                quantity: Number(formData.quantity),
                price: Number(formData.price)
            });
            onClose();
        } catch (err) {
            console.error('Error saving product:', err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
            <div className="surface-card w-full max-w-lg rounded-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                <div className="px-8 py-5 border-b border-white/5 flex justify-between items-center bg-slate-900/40">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-600 rounded-lg text-white">
                            <Package size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-white tracking-tight">
                            {product ? 'Edit Item Details' : 'Register New Item'}
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-500 hover:text-white p-1 hover:bg-white/5 rounded-lg transition-all"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-300 ml-1">Product Designation</label>
                        <input
                            type="text"
                            required
                            className="input-field w-full"
                            placeholder="e.g. Precision Components X-1"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Stock Quantity</label>
                            <input
                                type="number"
                                required
                                min="0"
                                className="input-field w-full"
                                placeholder="0"
                                value={formData.quantity}
                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Unit Price (Rs)</label>
                            <input
                                type="number"
                                required
                                min="0"
                                step="0.01"
                                className="input-field w-full"
                                placeholder="0.00"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="pt-6 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 btn-secondary text-sm"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-[2] btn-primary flex items-center justify-center gap-2"
                        >
                            {loading ? <Loader2 className="animate-spin" size={18} /> : (
                                <><Save size={18} /><span>{product ? 'Save Changes' : 'Initialize Product'}</span></>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
