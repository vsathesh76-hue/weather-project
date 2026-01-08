import React from 'react';
import { Sidebar } from './Sidebar';
import { Outlet } from 'react-router-dom';

export const Layout = () => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />
            <main style={{ flex: 1, padding: '20px', marginLeft: '250px', width: 'calc(100% - 250px)' }}>
                <header style={{
                    marginBottom: '2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backdropFilter: 'blur(10px)',
                    position: 'sticky',
                    top: 0,
                    zIndex: 10,
                    padding: '1rem 0'
                }}>
                    <div>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Tamil Nadu Weather Analytics</h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Real-time Data & Historical Analysis</p>
                    </div>
                    <div style={{
                        padding: '0.5rem 1rem',
                        background: 'var(--bg-card)',
                        borderRadius: '50px',
                        border: '1px solid var(--glass-border)',
                        fontSize: '0.85rem'
                    }}>
                        Data Source: IMD & RMC Chennai
                    </div>
                </header>
                <Outlet />
            </main>
        </div>
    );
};
