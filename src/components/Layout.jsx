import React from 'react';
import Navbar from './Navbar';

export default function Layout({ children }) {
    return (
        <div className="min-h-screen relative">
            <div className="bg-cosmic" />
            <div className="bg-blob -top-20 -left-20 opacity-30" />
            <div className="bg-blob bottom-0 right-0 opacity-20" style={{ animationDelay: '-10s' }} />

            <Navbar />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
                {children}
            </main>
        </div>
    );
}
