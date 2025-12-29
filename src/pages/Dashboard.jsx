import React, { useState, useMemo } from 'react';
import { useInventory } from '../hooks/useInventory';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import InventoryTable from '../components/InventoryTable';
import ProductModal from '../components/ProductModal';
import ConfirmModal from '../components/ConfirmModal';
import GlassCard from '../components/GlassCard';
import { exportToPDF } from '../utils/pdfExport';
import {
    Plus,
    Search,
    FileDown,
    Package,
    BarChart3,
    AlertCircle,
    Loader2,
    Filter
} from 'lucide-react';

export default function Dashboard() {
    const { products, loading, error, addProduct, updateProduct, deleteProduct } = useInventory();
    const { user } = useAuth();
    const showToast = useToast();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'low', 'out'
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [productToDelete, setProductToDelete] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesFilter =
                filterStatus === 'all' ? true :
                    filterStatus === 'low' ? (p.quantity > 0 && p.quantity <= 5) :
                        filterStatus === 'out' ? (p.quantity === 0) : true;
            return matchesSearch && matchesFilter;
        });
    }, [products, searchTerm, filterStatus]);

    const stats = useMemo(() => {
        const totalItems = products.reduce((acc, p) => acc + (Number(p.quantity) || 0), 0);
        const totalValue = products.reduce((acc, p) => acc + (Number(p.price) * Number(p.quantity) || 0), 0);
        const lowStockCount = products.filter(p => p.quantity <= 5).length;
        return { totalItems, totalValue, lowStockCount };
    }, [products]);

    const handleEdit = (product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleSave = async (productData) => {
        try {
            if (editingProduct) {
                await updateProduct(editingProduct.id, productData);
                showToast('Product updated successfully', 'success');
            } else {
                await addProduct(productData);
                showToast('Product added to inventory', 'success');
            }
        } catch (err) {
            showToast('Maintenance required. Database sync failed.', 'error');
        }
    };

    const handleDeleteClick = (id) => {
        setProductToDelete(id);
        setIsConfirmOpen(true);
    };

    const handleConfirmDelete = async () => {
        try {
            setDeleteLoading(true);
            await deleteProduct(productToDelete);
            showToast('Product removed', 'success');
            setIsConfirmOpen(false);
        } catch (err) {
            showToast('Failed to remove product', 'error');
        } finally {
            setDeleteLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="animate-spin text-indigo-500 mb-4" size={48} />
                <p className="text-slate-500 font-semibold tracking-wide">Syncing Data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="surface-card border-red-500/20 p-10 text-center max-w-xl mx-auto">
                <AlertCircle className="text-red-500 mx-auto mb-4" size={48} />
                <h2 className="text-2xl font-bold text-white mb-2">System Error</h2>
                <p className="text-slate-400 mb-6">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="btn-primary bg-red-600 hover:bg-red-500 shadow-red-900/20"
                >
                    Reconnect
                </button>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in duration-500 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-bold text-white tracking-tight">Dashboard</h1>
                    <p className="text-slate-500 mt-1 font-medium italic">Overview of {user?.email?.split('@')[0]}'s Warehouse</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => exportToPDF(products, "Inventory Report")}
                        className="btn-secondary flex items-center gap-2"
                    >
                        <FileDown size={18} />
                        <span>Export PDF</span>
                    </button>
                    <button
                        onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus size={18} />
                        <span>Add Product</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlassCard className="flex items-center gap-5 border-white/5 hover:border-indigo-500/20">
                    <div className="p-3.5 bg-indigo-500/10 text-indigo-400 rounded-xl">
                        <Package size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Stock</p>
                        <h3 className="text-2xl font-bold text-white">{stats.totalItems.toLocaleString()} Units</h3>
                    </div>
                </GlassCard>
                <GlassCard className="flex items-center gap-5 border-white/5 hover:border-emerald-500/20">
                    <div className="p-3.5 bg-emerald-500/10 text-emerald-400 rounded-xl">
                        <BarChart3 size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Inventory Value</p>
                        <h3 className="text-2xl font-bold text-white">Rs. {stats.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
                    </div>
                </GlassCard>
                <GlassCard className="flex items-center gap-5 border-white/5 hover:border-orange-500/20">
                    <div className="p-3.5 bg-orange-500/10 text-orange-400 rounded-xl">
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Stock Alerts</p>
                        <h3 className="text-2xl font-bold text-white">{stats.lowStockCount} Items Low</h3>
                    </div>
                </GlassCard>
            </div>

            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            className="input-field w-full pl-11 bg-white/[0.03]"
                            placeholder="Search by name or category..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2 relative">
                        <Filter size={16} className="text-slate-500 mr-1" />
                        <div className="relative">
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="input-field bg-slate-900/50 py-2 pl-4 pr-10 appearance-none cursor-pointer focus:ring-2 focus:ring-indigo-500/20 font-semibold text-sm"
                            >
                                <option value="all" className="bg-[#0f172a]">All Inventory</option>
                                <option value="low" className="bg-[#0f172a]">Low Stock</option>
                                <option value="out" className="bg-[#0f172a]">Out of Stock</option>
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <InventoryTable
                    products={filteredProducts}
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                />
            </div>

            <ProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                product={editingProduct}
            />

            <ConfirmModal
                isOpen={isConfirmOpen}
                onClose={() => setIsConfirmOpen(false)}
                onConfirm={handleConfirmDelete}
                title="Remove Item"
                message="This will permanently delete the item from the cloud database. This action cannot be undone."
                loading={deleteLoading}
            />
        </div>
    );
}
