import React, { useState, useEffect } from 'react';
import { X, Loader2, Save } from 'lucide-react';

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
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-all">
            <div className="glass-panel w-full max-w-md rounded-[2.5rem] overflow-hidden animate-in zoom-in-95 duration-300 shadow-[0_0_50px_rgba(0,0,0,0.5)] border-white/10 ring-1 ring-white/5">
                <div className="px-8 py-6 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
                    <h2 className="text-2xl font-black text-white tracking-tight">
                        {product ? 'Edit Product' : 'New Product'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white p-2 hover:bg-white/10 rounded-2xl transition-all active:scale-90"
                    >
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Product Name</label>
                        <input
                            type="text"
                            required
                            className="glass-input w-full h-14 text-lg font-bold"
                            placeholder="e.g. Cyber Deck X1"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Quantity</label>
                            <input
                                type="number"
                                required
                                min="0"
                                className="glass-input w-full h-14 text-lg font-bold"
                                placeholder="0"
                                value={formData.quantity}
                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Price ($)</label>
                            <input
                                type="number"
                                required
                                min="0"
                                step="0.01"
                                className="glass-input w-full h-14 text-lg font-bold"
                                placeholder="0.00"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="pt-6 flex gap-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 h-14 glass-button border-white/5 bg-white/5 hover:bg-white/10 text-gray-300 font-bold"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-[1.5] h-14 bg-primary-600 hover:bg-primary-500 text-white rounded-2xl font-black shadow-xl shadow-primary-900/40 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : (
                                <><Save size={20} /><span>{product ? 'Update' : 'Create'}</span></>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
