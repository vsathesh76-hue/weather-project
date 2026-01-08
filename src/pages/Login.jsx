import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, User, Lock, RefreshCw } from 'lucide-react';
import { Card } from '../components/ui/Card';

export const Login = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ username: '', password: '', captcha: '' });

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('user', 'Official User');
            setLoading(false);
            navigate('/');
        }, 1500);
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.95)), url("https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* Official Header Strip */}
            <div style={{ background: '#f8fafc', padding: '10px 0', borderBottom: '4px solid #b91c1c' }}>
                <div className="page-container" style={{ padding: '0 2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {/* Emblem Placeholder */}
                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '0.6rem', color: '#475569', textAlign: 'center' }}>Govt<br />Emblem</span>
                    </div>
                    <div>
                        <h1 style={{ color: '#0f172a', fontSize: '1.2rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', margin: 0 }}>Government of Tamil Nadu</h1>
                        <p style={{ color: '#334155', fontSize: '0.8rem', fontWeight: 600 }}>Department of Revenue & Disaster Management</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>

                <div style={{ width: '100%', maxWidth: '420px' }}>
                    <div style={{
                        background: 'rgba(30, 41, 59, 0.8)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)'
                    }}>
                        <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '1.5rem', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <ShieldCheck size={40} color="#3b82f6" style={{ marginBottom: '0.5rem' }} />
                            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#f8fafc' }}>Integrated Rainfall Portal</h2>
                            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Authorized Personnel Login Only</p>
                        </div>

                        <form onSubmit={handleLogin} style={{ padding: '2rem' }}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Username / Employee ID</label>
                                <div style={{ position: 'relative' }}>
                                    <User size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#64748b' }} />
                                    <input
                                        type="text"
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '10px 10px 10px 40px',
                                            background: '#0f172a',
                                            border: '1px solid #334155',
                                            borderRadius: '8px',
                                            color: 'white',
                                            fontSize: '0.95rem'
                                        }}
                                        placeholder="Enter ID"
                                    />
                                </div>
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Password</label>
                                <div style={{ position: 'relative' }}>
                                    <Lock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#64748b' }} />
                                    <input
                                        type="password"
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '10px 10px 10px 40px',
                                            background: '#0f172a',
                                            border: '1px solid #334155',
                                            borderRadius: '8px',
                                            color: 'white'
                                        }}
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Security Code</label>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <div style={{
                                        flex: 1,
                                        background: '#e2e8f0',
                                        borderRadius: '6px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontFamily: 'monospace',
                                        fontSize: '1.2rem',
                                        fontWeight: 'bold',
                                        color: '#0f172a',
                                        letterSpacing: '4px',
                                        fontStyle: 'italic',
                                        textDecoration: 'line-through'
                                    }}>
                                        8Xk92m
                                    </div>
                                    <button type="button" style={{ padding: '0 10px', background: 'transparent', border: '1px solid #334155', borderRadius: '6px', color: '#94a3b8' }}>
                                        <RefreshCw size={18} />
                                    </button>
                                </div>
                                <input
                                    type="text"
                                    required
                                    placeholder="Enter code shown above"
                                    style={{
                                        width: '100%',
                                        marginTop: '0.5rem',
                                        padding: '10px',
                                        background: '#0f172a',
                                        border: '1px solid #334155',
                                        borderRadius: '8px',
                                        color: 'white'
                                    }}
                                />
                            </div>

                            <button
                                disabled={loading}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    background: 'var(--accent-blue)',
                                    color: 'white',
                                    borderRadius: '8px',
                                    fontWeight: 600,
                                    fontSize: '1rem',
                                    opacity: loading ? 0.7 : 1,
                                    transition: 'background 0.2s'
                                }}
                            >
                                {loading ? 'Authenticating...' : 'Secure Login'}
                            </button>

                            <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.85rem' }}>
                                <a href="#" style={{ color: '#64748b', textDecoration: 'underline' }}>Forgot Password?</a>
                                <span style={{ margin: '0 8px', color: '#334155' }}>|</span>
                                <a href="#" style={{ color: '#64748b', textDecoration: 'underline' }}>Department Access Policy</a>
                            </div>
                        </form>
                    </div>

                    <p style={{ textAlign: 'center', marginTop: '2rem', color: '#94a3b8', fontSize: '0.8rem' }}>
                        © 2026 Department of Meteorology, Govt of Tamil Nadu.<br />
                        Unauthorized access is a punishable offense.
                    </p>
                </div>
            </div>
        </div>
    );
};
