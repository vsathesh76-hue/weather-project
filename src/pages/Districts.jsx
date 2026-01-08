import React from 'react';
import { Card } from '../components/ui/Card';
import { distinctData } from '../data/districts';

export const Districts = () => {
    // Helper to get color based on intensity
    const getIntensityColor = (rainfall) => {
        if (rainfall > 1500) return '#1e3a8a'; // heavy blue
        if (rainfall > 1200) return '#1d4ed8';
        if (rainfall > 1000) return '#3b82f6';
        if (rainfall > 800) return '#60a5fa';
        return '#93c5fd'; // light blue
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>District-wise Rainfall Intensity</h2>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Annual Average (cm)
                </div>
            </div>

            <Card>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                    {distinctData.sort((a, b) => b.rainfall - a.rainfall).map((district) => (
                        <div
                            key={district.id}
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                borderRadius: '8px',
                                padding: '1rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                                borderLeft: `4px solid ${getIntensityColor(district.rainfall)}`
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontWeight: 600 }}>{district.name}</span>
                                <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>{district.region}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'end', gap: '4px' }}>
                                <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{(district.rainfall / 10).toFixed(1)}</span>
                                <span style={{ fontSize: '0.9rem', paddingBottom: '4px', opacity: 0.7 }}>cm</span>
                            </div>
                            <div style={{ fontSize: '0.8rem', color: district.tendency === 'High' ? 'var(--accent-blue)' : 'var(--text-secondary)' }}>
                                {district.tendency} Rainfall Zone
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default Districts; // Default export for lazy loading or standard import
