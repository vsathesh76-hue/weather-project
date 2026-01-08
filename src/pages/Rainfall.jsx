import React from 'react';
import { Card } from '../components/ui/Card';
import { rainfallData } from '../data/rainfall';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export const Rainfall = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Rainfall Analysis (2005 - 2025)</h2>
                <select style={{ padding: '0.5rem', borderRadius: '8px', background: 'var(--bg-card)', color: 'white', border: '1px solid var(--glass-border)' }}>
                    <option>All Years</option>
                    <option>Last 10 Years</option>
                    <option>Last 5 Years</option>
                </select>
            </div>

            <Card title="Monsoon Distribution Analysis" subtitle="Comparison of South-West and North-East Monsoon contribution (in cm)">
                <div style={{ height: '400px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={rainfallData.map(d => ({ ...d, swMonsoon: d.swMonsoon / 10, neMonsoon: d.neMonsoon / 10 }))}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                            <XAxis dataKey="year" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" unit=" cm" />
                            <Tooltip
                                formatter={(value) => [`${value.toFixed(1)} cm`, 'Rainfall']}
                                cursor={{ fill: '#334155', opacity: 0.4 }}
                                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: '#334155', color: '#f8fafc' }}
                            />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} />
                            <Bar dataKey="swMonsoon" name="SW Monsoon" stackId="a" fill="#0ea5e9" radius={[0, 0, 4, 4]} />
                            <Bar dataKey="neMonsoon" name="NE Monsoon" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
                <Card title="Detailed Rainfall Data Logs">
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                    <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Year</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Total (cm)</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>SW Monsoon (cm)</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>NE Monsoon (cm)</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[...rainfallData].reverse().map((row) => (
                                    <tr key={row.year} style={{ borderBottom: '1px solid #1e293b' }}>
                                        <td style={{ padding: '1rem', fontWeight: 500 }}>{row.year}</td>
                                        <td style={{ padding: '1rem' }}>{(row.rainfall / 10).toFixed(1)}</td>
                                        <td style={{ padding: '1rem' }}>{(row.swMonsoon / 10).toFixed(1)}</td>
                                        <td style={{ padding: '1rem' }}>{(row.neMonsoon / 10).toFixed(1)}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                padding: '4px 8px',
                                                borderRadius: '4px',
                                                fontSize: '0.8rem',
                                                background: row.category.includes('Excess') || row.category.includes('Flood') ? '#3b82f630' :
                                                    row.category.includes('Deficit') ? '#ef444430' : '#10b98130',
                                                color: row.category.includes('Excess') || row.category.includes('Flood') ? '#60a5fa' :
                                                    row.category.includes('Deficit') ? '#f87171' : '#34d399'
                                            }}>
                                                {row.category}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Rainfall;
