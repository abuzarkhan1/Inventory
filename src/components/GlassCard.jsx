import React from 'react';

export default function GlassCard({ children, className = '' }) {
    return (
        <div className={`surface-card p-6 ${className}`}>
            {children}
        </div>
    );
}
// Keeping filename as GlassCard to avoid excessive renaming, but using professional styles.
