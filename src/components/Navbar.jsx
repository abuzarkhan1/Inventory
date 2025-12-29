import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Package } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logout();
            navigate('/login');
        } catch (err) {
            console.error('Failed to log out', err);
        }
    }

    return (
        <nav className="sticky top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="glass-panel px-6 py-4 rounded-3xl flex justify-between items-center border-white/10 ring-1 ring-white/5">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="bg-primary-500 p-2.5 rounded-2xl text-white shadow-lg shadow-primary-500/20">
                                <Package size={22} />
                            </div>
                            <span className="text-2xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent tracking-tight">
                                Inventory
                            </span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-6">
                        <span className="text-sm font-medium text-gray-400 hidden sm:inline-block border-r border-white/10 pr-6">
                            {user?.email}
                        </span>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-gray-400 hover:text-red-400 px-4 py-2 rounded-xl hover:bg-red-500/10 transition-all duration-300 active:scale-95"
                        >
                            <LogOut size={18} />
                            <span className="text-sm font-bold">Logout</span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
