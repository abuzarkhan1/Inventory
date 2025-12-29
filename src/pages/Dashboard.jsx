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
    TrendingUp,
    AlertCircle,
    Loader2,
    Sparkles
} from 'lucide-react';

export default function Dashboard() {
    const { products, loading, error, addProduct, updateProduct, deleteProduct } = useInventory();
    const { user } = useAuth();
    const showToast = useToast();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [productToDelete, setProductToDelete] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const filteredProducts = useMemo(() => {
        return products.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [products, searchTerm]);

    const stats = useMemo(() => {
        const totalItems = products.reduce((acc, p) => acc + (Number(p.quantity) || 0), 0);
        const totalValue = products.reduce((acc, p) => acc + (Number(p.price) * Number(p.quantity) || 0), 0);
        const lowStockCount = products.filter(p => p.quantity <= 10).length;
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
                showToast('Product updated successfully!', 'success');
            } else {
                await addProduct(productData);
                showToast('Product added to vault!', 'success');
            }
        } catch (err) {
            showToast('Action failed. Check database permissions.', 'error');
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
            showToast('Product purged from inventory.', 'success');
            setIsConfirmOpen(false);
        } catch (err) {
            showToast('Purge failed.', 'error');
        } finally {
            setDeleteLoading(false);
        }
    };

    const openAddModal = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <div className="relative">
                    <Loader2 className="animate-spin text-primary-500" size={64} />
                    <Sparkles className="absolute top-0 right-0 text-primary-400 animate-pulse" size={24} />
                </div>
                <p className="text-gray-400 font-bold text-xl mt-6 tracking-widest animate-pulse">SYNCHRONIZING...</p>
            </div>
        );
    }

    if (error) {
        return (
            <GlassCard className="border-red-500/30 text-center max-w-2xl mx-auto py-12">
                <AlertCircle className="text-red-500 mx-auto mb-6" size={64} strokeWidth={1} />
                <h2 className="text-3xl font-black text-white mb-4">Transmission Error</h2>
                <p className="text-gray-400 font-medium mb-8 leading-relaxed">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="glass-button bg-red-500/10 hover:bg-red-500/20 text-red-400 border-red-500/20 px-10"
                >
                    Retry Connection
                </button>
            </GlassCard>
        );
    }

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div>
                    <h1 className="text-5xl font-black text-white tracking-tighter">Inventory</h1>
                    <p className="text-gray-400 mt-2 font-semibold text-lg">Central hub for your dark warehouse</p>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => {
                            exportToPDF(products, user?.email?.split('@')[0] + "'s Shop");
                            showToast('PDF Export triggered', 'info');
                        }}
                        className="flex items-center gap-3 glass-button"
                    >
                        <FileDown size={20} />
                        <span className="font-bold">Export Report</span>
                    </button>
                    <button
                        onClick={openAddModal}
                        className="flex items-center gap-3 px-8 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-2xl font-black shadow-xl shadow-primary-900/40 transition-all active:scale-95"
                    >
                        <Plus size={22} strokeWidth={3} />
                        <span>Add Item</span>
                    </button>
                </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlassCard className="flex items-start justify-between group hover:border-blue-500/30">
                    <div className="space-y-1">
                        <p className="text-xs font-black text-gray-500 uppercase tracking-[0.2em]">Total Units</p>
                        <h3 className="text-4xl font-black text-white">{stats.totalItems}</h3>
                    </div>
                    <div className="p-4 bg-blue-500/10 text-blue-400 rounded-2xl group-hover:scale-110 transition-transform">
                        <Package size={28} />
                    </div>
                </GlassCard>
                <GlassCard className="flex items-start justify-between group hover:border-emerald-500/30">
                    <div className="space-y-1">
                        <p className="text-xs font-black text-gray-500 uppercase tracking-[0.2em]">Net Value</p>
                        <h3 className="text-4xl font-black text-white">Rs{stats.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
                    </div>
                    <div className="p-4 bg-emerald-500/10 text-emerald-400 rounded-2xl group-hover:scale-110 transition-transform">
                        <TrendingUp size={28} />
                    </div>
                </GlassCard>
                <GlassCard className="flex items-start justify-between group hover:border-amber-500/30">
                    <div className="space-y-1">
                        <p className="text-xs font-black text-gray-500 uppercase tracking-[0.2em]">Low Stock Alert</p>
                        <h3 className="text-4xl font-black text-white">{stats.lowStockCount}</h3>
                    </div>
                    <div className="p-4 bg-amber-500/10 text-amber-400 rounded-2xl group-hover:scale-110 transition-transform">
                        <AlertCircle size={28} />
                    </div>
                </GlassCard>
            </div>

            {/* Search and Table Section */}
            <div className="space-y-6">
                <div className="relative max-w-xl group">
                    <span className="absolute inset-y-0 left-0 pl-5 flex items-center text-gray-500 group-focus-within:text-primary-400 transition-colors">
                        <Search size={22} />
                    </span>
                    <input
                        type="text"
                        className="glass-input w-full pl-14 h-16 text-lg font-bold !bg-white/[0.02]"
                        placeholder="Scan for products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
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
                title="Purge Item?"
                message="This action will permanently delete the item from your secure database."
                loading={deleteLoading}
            />
        </div>
    );
}
