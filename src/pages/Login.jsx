import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { LogIn, Mail, Lock, Loader2 } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const showToast = useToast();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            setLoading(true);
            await login(email, password);
            showToast('Welcome back!', 'success');
            navigate('/');
        } catch (err) {
            showToast('Failed to log in. Please check your credentials.', 'error');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-cosmic flex items-center justify-center p-4">
            <div className="bg-blob -top-20 -left-20" />
            <div className="bg-blob bottom-0 right-0 opacity-50" style={{ animationDelay: '-5s' }} />

            <div className="max-w-md w-full glass-panel rounded-3xl p-8 border-white/10 animate-in fade-in zoom-in-95 duration-500">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center p-4 bg-primary-500/20 rounded-2xl mb-6 text-primary-400 border border-primary-500/20">
                        <LogIn size={40} />
                    </div>
                    <h1 className="text-4xl font-black text-white tracking-tight">Login</h1>
                    <p className="text-gray-400 mt-3 font-medium">Access your dark inventory</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-300 ml-1">Email</label>
                        <div className="relative group">
                            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-500 group-focus-within:text-primary-400 transition-colors">
                                <Mail size={18} />
                            </span>
                            <input
                                type="email"
                                required
                                className="glass-input w-full pl-12 h-12"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-300 ml-1">Password</label>
                        <div className="relative group">
                            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-500 group-focus-within:text-primary-400 transition-colors">
                                <Lock size={18} />
                            </span>
                            <input
                                type="password"
                                required
                                className="glass-input w-full pl-12 h-12"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full h-12 bg-primary-600/90 hover:bg-primary-500 text-white rounded-xl font-bold shadow-lg shadow-primary-900/20 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 mt-8"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : 'Sign In'}
                    </button>
                </form>

                <p className="text-center mt-10 text-gray-400 font-medium">
                    New here?{' '}
                    <Link to="/register" className="text-primary-400 hover:text-primary-300 underline underline-offset-4 transition-colors">
                        Create an account
                    </Link>
                </p>
            </div>
        </div>
    );
}
