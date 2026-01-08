import React from 'react';
import { Card } from '../components/ui/Card';
import { rainfallData } from '../data/rainfall';
import { cycloneData } from '../data/cyclones';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { CloudRain, Wind, Thermometer, AlertTriangle } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, subtext, color }) => (
    <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{label}</p>
                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0' }}>{value}</h2>
                <p style={{ fontSize: '0.8rem', color: color }}>{subtext}</p>
            </div>
            <div style={{ padding: '10px', background: `${color}20`, borderRadius: '10px', color: color }}>
                <Icon size={24} />
            </div>
        </div>
    </Card>
);

export const Dashboard = () => {
    const recentRain = rainfallData[rainfallData.length - 1]; // 2024
    const recentCyclone = cycloneData[cycloneData.length - 1]; // Fengal

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                <StatCard
                    icon={CloudRain}
                    label={`Annual Rainfall (${recentRain.year})`}
                    value={`${(recentRain.rainfall / 10).toFixed(1)} cm`}
                    subtext={`Status: ${recentRain.category}`}
                    color="var(--accent-blue)"
                />
                <StatCard
                    icon={Wind}
                    label="Latest Cyclone"
                    value={recentCyclone.name}
                    subtext={`Severity: ${recentCyclone.severity}`}
                    color="var(--accent-red)"
                />
                <StatCard
                    icon={Thermometer}
                    label="Avg Temperature"
                    value="32°C"
                    subtext="Coastal TN Average"
                    color="#f59e0b"
                />
                <StatCard
                    icon={AlertTriangle}
                    label="Active Alerts"
                    value="2"
                    subtext="Heavy Rain in Delta Dists"
                    color="#ef4444"
                />
            </div>

            {/* Main Charts Area */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', height: '400px' }}>
                <Card title="Rainfall Trend (2005-2025)" subtitle="Annual rainfall comparison in cm">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={rainfallData.map(d => ({ ...d, rainfall: d.rainfall / 10 }))}>
                            <defs>
                                <linearGradient id="colorRain" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                            <XAxis dataKey="year" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" unit=" cm" />
                            <Tooltip
                                formatter={(value) => [`${value.toFixed(1)} cm`, 'Rainfall']}
                                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: '#334155', color: '#f8fafc' }}
                                itemStyle={{ color: '#f8fafc' }}
                            />
                            <Area type="monotone" dataKey="rainfall" stroke="var(--accent-blue)" fillOpacity={1} fill="url(#colorRain)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>

                <Card title="Latest Cyclone Track" subtitle={recentCyclone.name}>
                    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ flex: 1, background: '#000', borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
                            {/* Placeholder for map - in real app would be a map component */}
                            <div style={{ position: 'absolute', inset: 0, opacity: 0.5, background: 'linear-gradient(45deg, #1e293b, #0f172a)' }} />
                            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#64748b' }}>
                                Map Visualization Placeholder
                            </div>
                        </div>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ color: '#94a3b8' }}>Landfall</span>
                                <span>{recentCyclone.location}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#94a3b8' }}>Impact</span>
                                <span style={{ color: '#f59e0b' }}>{recentCyclone.impact}</span>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Monsoon Comparison */}
            <Card title="Monsoon Splits" subtitle="South-West vs North-East Monsoon Performance">
                <div style={{ height: '250px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={rainfallData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                            <XAxis dataKey="year" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: '#334155' }} />
                            <Line type="monotone" dataKey="swMonsoon" name="SW Monsoon" stroke="#0ea5e9" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="neMonsoon" name="NE Monsoon (Major)" stroke="#3b82f6" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </Card>
        </div>
    );
};
