"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await fetch('http://127.0.0.1:8000/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.detail || 'Invalid credentials');
            }
            const data = await res.json();
            localStorage.setItem('token', data.access_token);
            localStorage.setItem('one_thing_user', email);
            router.push('/tasks');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSocialLogin = (provider: string) => {
        if (provider === 'Google') {
            window.location.href = 'http://127.0.0.1:8000/auth/google/login';
        } else if (provider === 'GitHub') {
            window.location.href = 'http://127.0.0.1:8000/auth/github/login';
        }
    }

    return (
        <div style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                    width: '100%', maxWidth: '440px',
                    background: 'var(--bg-card)', padding: '3.5rem',
                    borderRadius: '2rem', border: '1px solid var(--border-color)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.75rem' }}>Welcome Back</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Log in to your TaskFlow workspace.</p>
                </div>

                {error && (
                    <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', padding: '1rem', borderRadius: '0.75rem', marginBottom: '2rem', fontSize: '0.9rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                        ⚠️ {error}
                    </div>
                )}

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email</label>
                        <input type="email" placeholder="name@domain.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Password</label>
                            <a href="#" style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Forgot?</a>
                        </div>
                        <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>

                    <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '1rem', width: '100%', padding: '1rem' }}>
                        {loading ? 'Authenticating...' : 'Sign In'}
                    </button>
                </form>

                <div style={{ margin: '2.5rem 0', display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>
                    <div style={{ height: '1px', flex: 1, background: 'var(--border-color)' }}></div>
                    OR CONTINUE WITH
                    <div style={{ height: '1px', flex: 1, background: 'var(--border-color)' }}></div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <button onClick={() => handleSocialLogin('Google')} className="btn-secondary" style={{ padding: '0.75rem' }}>
                        <img src="https://www.svgrepo.com/show/475656/google-color.svg" width="18" alt="Google" />
                        Google
                    </button>
                    <button onClick={() => handleSocialLogin('GitHub')} className="btn-secondary" style={{ padding: '0.75rem' }}>
                        <img src="https://www.svgrepo.com/show/475654/github-color.svg" width="18" alt="GitHub" />
                        GitHub
                    </button>
                </div>

                <p style={{ marginTop: '3rem', textAlign: 'center', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                    New here? <Link href="/signup" style={{ color: 'var(--white)', fontWeight: 700, textDecoration: 'underline' }}>Create account</Link>
                </p>
            </motion.div>
        </div>
    );
}
