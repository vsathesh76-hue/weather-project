import React from 'react';

export const Card = ({ children, title, subtitle, className = '' }) => {
    return (
        <div className={`glass-panel ${className}`} style={{ padding: '1.5rem', height: '100%', position: 'relative', overflow: 'hidden' }}>
            {(title || subtitle) && (
                <div style={{ marginBottom: '1rem' }}>
                    {title && <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{title}</h3>}
                    {subtitle && <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{subtitle}</p>}
                </div>
            )}
            {children}
        </div>
    );
};
