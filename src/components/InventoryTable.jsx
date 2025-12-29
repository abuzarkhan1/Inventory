import React from 'react';
import { Edit2, Trash2, Box } from 'lucide-react';
import GlassCard from './GlassCard';

export default function InventoryTable({ products, onEdit, onDelete }) {
    if (products.length === 0) {
        return (
            <GlassCard className="flex flex-col items-center justify-center py-20 border-dashed border-white/10">
                <div className="inline-flex items-center justify-center p-6 bg-white/5 rounded-3xl text-gray-500 mb-6">
                    <Box size={48} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Inventory is empty</h3>
                <p className="text-gray-400 text-center max-w-xs">Your dark vault has no items yet. Start adding products to populate it.</p>
            </GlassCard>
        );
    }

    return (
        <GlassCard className="!p-0 overflow-hidden border-white/10 ring-1 ring-white/5">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/[0.02] border-b border-white/10">
                            <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Product</th>
                            <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Status</th>
                            <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Price</th>
                            <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-[0.2em] text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-white/[0.04] transition-all duration-300 group">
                                <td className="px-8 py-6">
                                    <span className="font-bold text-white text-lg tracking-tight">{product.name}</span>
                                </td>
                                <td className="px-8 py-6">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest Rs{product.quantity > 10
                                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                        }`}>
                                        {product.quantity} UNITS
                                    </span>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="text-white font-black text-lg">Rs{Number(product.price).toFixed(2)}</span>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                                        <button
                                            onClick={() => onEdit(product)}
                                            className="p-2.5 text-primary-400 hover:bg-primary-500/20 rounded-xl border border-transparent hover:border-primary-500/30 transition-all active:scale-95"
                                            title="Edit Product"
                                        >
                                            <Edit2 size={18} />
                                        </button>
                                        <button
                                            onClick={() => onDelete(product.id)}
                                            className="p-2.5 text-red-500 hover:bg-red-500/20 rounded-xl border border-transparent hover:border-red-500/30 transition-all active:scale-95"
                                            title="Delete Product"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </GlassCard>
    );
}
