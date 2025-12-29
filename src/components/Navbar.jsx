import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutGrid } from 'lucide-react';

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
        <nav className="border-b border-white/5 bg-[#030712]/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2.5 group">
                            <span className="text-xl font-bold text-white tracking-tight">
                                Inventory<span className="text-indigo-500">Pro</span>
                            </span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex flex-col items-end border-r border-white/10 pr-4">
                            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Account</span>
                            <span className="text-sm font-semibold text-slate-300">{user?.email}</span>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-slate-400 hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 transition-all"
                        >
                            <LogOut size={18} />
                            <span className="text-sm font-bold">Sign Out</span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
