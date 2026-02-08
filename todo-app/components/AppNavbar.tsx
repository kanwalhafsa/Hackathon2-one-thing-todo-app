"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

const AppNavbar = () => {
    const pathname = usePathname();
    const router = useRouter();
    const [user, setUser] = useState<string | null>(null);

    useEffect(() => {
        const savedUser = localStorage.getItem('one_thing_user');
        if (savedUser) setUser(savedUser);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('one_thing_user');
        localStorage.removeItem('token');
        setUser(null);
        router.push('/login');
    };

    return (
        <nav className="glass-effect" style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            padding: '1.25rem 0',
            borderBottom: '1px solid var(--border-color)'
        }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span style={{
                        background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
                        width: '32px', height: '32px', borderRadius: '8px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', fontSize: '1.2rem'
                    }}>❖</span>
                    <span className="gradient-text">TaskFlow</span>
                </Link>

                <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', margin: 0, padding: 0, alignItems: 'center' }}>
                    <li>
                        <Link href="/" style={{
                            color: pathname === "/" ? 'var(--text-primary)' : 'var(--text-secondary)',
                            fontWeight: pathname === "/" ? 700 : 500,
                            fontSize: '0.95rem'
                        }}>
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="/tasks" style={{
                            color: pathname === "/tasks" ? 'var(--text-primary)' : 'var(--text-secondary)',
                            fontWeight: pathname === "/tasks" ? 700 : 500,
                            fontSize: '0.95rem'
                        }}>
                            Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link href="/about" style={{
                            color: pathname === "/about" ? 'var(--text-primary)' : 'var(--text-secondary)',
                            fontWeight: pathname === "/about" ? 700 : 500,
                            fontSize: '0.95rem'
                        }}>
                            About
                        </Link>
                    </li>
                </ul>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{
                                background: 'rgba(255,255,255,0.05)',
                                padding: '0.4rem 0.8rem',
                                borderRadius: '2rem',
                                display: 'flex', alignItems: 'center', gap: '0.75rem',
                                border: '1px solid var(--border-color)'
                            }}>
                                <div style={{
                                    background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
                                    color: 'white',
                                    width: '28px', height: '28px',
                                    borderRadius: '50%',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontWeight: 800, fontSize: '0.8rem'
                                }}>
                                    {user[0].toUpperCase()}
                                </div>
                                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                                    {user.split('@')[0]}
                                </span>
                            </div>
                            <button onClick={handleLogout} className="btn-secondary" style={{
                                padding: '0.5rem 1rem', fontSize: '0.85rem'
                            }}>
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link href="/login">
                            <button className="btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}>
                                Sign In
                            </button>
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default AppNavbar;
