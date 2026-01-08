import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CloudRain, Wind, Map, CloudSun } from 'lucide-react';

const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: CloudRain, label: 'Rainfall Analysis', path: '/rainfall' },
    { icon: Wind, label: 'Cyclone Tracker', path: '/cyclones' },
    { icon: Map, label: 'District View', path: '/districts' },
    { icon: CloudSun, label: 'Forecast', path: '/forecast' },
];

export const Sidebar = () => {
    return (
        <aside style={{
            width: '250px',
            height: '100vh',
            background: 'var(--bg-card)',
            borderRight: '1px solid var(--glass-border)',
            position: 'fixed',
            left: 0,
            top: 0,
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '32px', height: '32px', background: 'var(--accent-blue)', borderRadius: '8px' }}></div>
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>TN Weather</span>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            borderRadius: '12px',
                            color: isActive ? 'white' : 'var(--text-secondary)',
                            background: isActive ? 'var(--accent-blue)' : 'transparent',
                            transition: 'all 0.3s ease',
                            fontWeight: 500
                        })}
                    >
                        <item.icon size={20} />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div style={{ marginTop: 'auto', padding: '1rem', background: '#0f172a', borderRadius: '12px', fontSize: '0.8rem', color: '#64748b' }}>
                © 2026 TN Weather Analysis. <br />All rights reserved.
            </div>
        </aside>
    );
};
