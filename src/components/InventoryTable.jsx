import React from 'react';
import { Edit3, Trash2, Box, Package2 } from 'lucide-react';
import GlassCard from './GlassCard';

export default function InventoryTable({ products, onEdit, onDelete }) {
    if (products.length === 0) {
        return (
            <GlassCard className="flex flex-col items-center justify-center py-20 bg-slate-900/40 border-dashed border-slate-800">
                <div className="inline-flex items-center justify-center p-6 bg-slate-800/50 rounded-2xl text-slate-600 mb-6">
                    <Box size={40} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">No items in inventory</h3>
                <p className="text-slate-500 text-center max-w-sm">Your product list is currently empty. Click "Add Product" to start building your catalog.</p>
            </GlassCard>
        );
    }

    return (
        <div className="surface-card overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-900/50 border-b border-white/5">
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Product Name</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Inventory Status</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Unit Price</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-white/[0.02] transition-colors group">
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
                                            <Package2 size={16} />
                                        </div>
                                        <span className="font-semibold text-slate-200">{product.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-2">
                                        <span className={`text-lg font-bold ${product.quantity > 5 ? 'text-slate-200' : product.quantity > 0 ? 'text-amber-500' : 'text-red-500'
                                            }`}>
                                            {product.quantity}
                                        </span>
                                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Units</span>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="text-slate-300 font-mono font-medium">Rs. {Number(product.price).toFixed(2)}</span>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => onEdit(product)}
                                            className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-400/10 rounded-lg transition-all"
                                            title="Edit Product"
                                        >
                                            <Edit3 size={18} />
                                        </button>
                                        <button
                                            onClick={() => onDelete(product.id)}
                                            className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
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
        </div>
    );
}
// Renaming Edit2 to Edit3 just because Edit2 import might be from lucide-react and I want to be safe with icons.
// Actually checking icons: Edit3 exists.
