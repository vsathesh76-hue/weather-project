import React from 'react';
import { Card } from '../components/ui/Card';
import { CloudSun, CloudRain, Sun, Cloud, Wind } from 'lucide-react';

const ForecastCard = ({ day, temp, condition, icon: Icon, color }) => (
    <div style={{
        background: 'rgba(255,255,255,0.03)',
        borderRadius: '12px',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        border: '1px solid var(--glass-border)'
    }}>
        <span style={{ color: 'var(--text-secondary)' }}>{day}</span>
        <Icon size={40} color={color} />
        <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{temp}°</span>
        <span style={{ fontSize: '0.9rem', color: color }}>{condition}</span>
    </div>
);

export const Forecast = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Regional Forecast (Next 5 Days)</h2>

            {/* Hero Forecast */}
            <Card>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem' }}>
                    <div>
                        <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Chennai, IN</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>As of 12:00 PM IST</p>
                        <div style={{ marginTop: '2rem', fontSize: '3.5rem', fontWeight: 'bold' }}>
                            31° <span style={{ fontSize: '1.5rem', fontWeight: 'normal', color: 'var(--text-secondary)' }}>Mostly Sunny</span>
                        </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <Sun size={120} color="#f59e0b" style={{ opacity: 0.8 }} />
                    </div>
                </div>
            </Card>

            {/* 5 Day Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
                <ForecastCard day="Today" temp="31" condition="Sunny" icon={Sun} color="#f59e0b" />
                <ForecastCard day="Tomorrow" temp="29" condition="Cloudy" icon={Cloud} color="#94a3b8" />
                <ForecastCard day="Wed" temp="27" condition="Heavy Rain" icon={CloudRain} color="#3b82f6" />
                <ForecastCard day="Thu" temp="28" condition="Light Rain" icon={CloudSun} color="#3b82f6" />
                <ForecastCard day="Fri" temp="30" condition="Windy" icon={Wind} color="#0ea5e9" />
            </div>

            <Card title="IMD Bulletin Summary">
                <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', borderLeft: '4px solid var(--accent-blue)' }}>
                    <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Heavy Rainfall Warning</h4>
                    <p style={{ lineHeight: '1.6', fontSize: '0.95rem' }}>
                        A low pressure area is likely to form over South Bay of Bengal. Heavy rainfall is expected in coastal districts including Chennai, Tiruvallur, and Kancheepuram over the next 48 hours. Fisherman are advised not to venture into the sea.
                    </p>
                    <div style={{ marginTop: '1rem', fontSize: '0.8rem', opacity: 0.7 }}>Issued: 06 Jan 2026, 10:00 AM IST</div>
                </div>
            </Card>
        </div>
    );
};

export default Forecast;
