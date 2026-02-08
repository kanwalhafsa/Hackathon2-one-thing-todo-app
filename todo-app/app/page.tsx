"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <section style={{ padding: '10rem 0 6rem', position: 'relative', overflow: 'hidden' }}>
                {/* Background Decorative Gradients */}
                <div style={{
                    position: 'absolute', top: '-10%', right: '-10%',
                    width: '400px', height: '400px',
                    background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)',
                    pointerEvents: 'none'
                }}></div>
                <div style={{
                    position: 'absolute', bottom: '0', left: '-5%',
                    width: '500px', height: '500px',
                    background: 'radial-gradient(circle, rgba(129, 140, 248, 0.1) 0%, transparent 70%)',
                    pointerEvents: 'none'
                }}></div>

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ textAlign: 'center' }}
                    >
                        <div style={{
                            display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '2rem',
                            background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.2)',
                            color: 'var(--accent-blue)', fontSize: '0.85rem', fontWeight: 700,
                            marginBottom: '2rem', letterSpacing: '0.05em', textTransform: 'uppercase'
                        }}>
                            V2.0 is now live
                        </div>
                        <h1 style={{
                            fontSize: 'min(10vw, 4.5rem)', fontWeight: 800, letterSpacing: '-0.04em',
                            color: 'var(--text-primary)', marginBottom: '1.5rem', lineHeight: 1
                        }}>
                            Organize with <span className="gradient-text">Precision.</span><br />
                            Master your day.
                        </h1>
                        <p style={{
                            fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '650px',
                            margin: '0 auto 3rem', lineHeight: 1.6
                        }}>
                            A high-performance task manager designed for specialists. Streamline your workflow with the power of focus.
                        </p>
                        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', alignItems: 'center' }}>
                            <Link href="/tasks">
                                <button className="btn-primary" style={{ padding: '1.1rem 2.5rem', fontSize: '1.1rem' }}>
                                    Open Dashboard
                                </button>
                            </Link>
                            <Link href="/login">
                                <button className="btn-secondary" style={{ padding: '1.1rem 2.5rem', fontSize: '1.1rem' }}>
                                    Sign In
                                </button>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Interactive Preview Section */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, duration: 1 }}
                        style={{
                            marginTop: '6rem',
                            position: 'relative',
                            borderRadius: '1.5rem',
                            overflow: 'hidden',
                            boxShadow: '0 0 100px -20px rgba(56, 189, 248, 0.1)',
                            border: '1px solid var(--border-color)',
                            background: 'var(--bg-card)',
                            maxWidth: '1100px',
                            margin: '6rem auto 0'
                        }}
                    >
                        {/* Window Controls */}
                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '15px 24px', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}></div>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></div>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}></div>
                            <div style={{ marginLeft: 'auto', background: 'rgba(255,255,255,0.05)', padding: '4px 16px', borderRadius: '1rem', fontSize: '11px', color: 'var(--text-muted)' }}>Dashboard / Productivity</div>
                        </div>

                        {/* Dashboard Content Mock */}
                        <div style={{ padding: '3rem', display: 'flex', flexWrap: 'wrap', gap: '3rem' }}>
                            <div style={{ flex: '1 1 300px' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>The Power of <span className="gradient-text">Focus</span></h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                    {[1, 2, 3].map(i => (
                                        <div key={i} style={{
                                            background: 'var(--bg-surface)', padding: '1.25rem', borderRadius: '1rem',
                                            border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '1rem'
                                        }}>
                                            <div style={{ width: '24px', height: '24px', borderRadius: '6px', border: '2px solid var(--accent-blue)', opacity: 0.6 }}></div>
                                            <div style={{ height: '12px', width: i === 1 ? '70%' : '50%', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div style={{ flex: '1 1 400px', background: 'rgba(255,255,255,0.02)', borderRadius: '1.5rem', border: '1px solid var(--border-color)', padding: '2rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Activity Chart</div>
                                    <div style={{ width: '100px', height: '10px', background: 'var(--accent-blue)', borderRadius: '4px', opacity: 0.3 }}></div>
                                </div>
                                <div style={{ height: '150px', display: 'flex', alignItems: 'flex-end', gap: '12px' }}>
                                    {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                                        <div key={i} style={{ flex: 1, height: `${h}%`, background: 'var(--accent-blue)', borderRadius: '4px 4px 0 0', opacity: 0.2 + (i * 0.1) }}></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Grid Features */}
            <section style={{ padding: '10rem 0' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                        <h2 style={{ fontSize: '3rem', fontWeight: 800 }}>Built for <span className="gradient-text">Speed.</span></h2>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginTop: '1rem' }}>Experience the most fluid task management interface yet.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
                        <FeatureCard
                            title="Cloud Sync"
                            desc="Real-time synchronization across all your devices and browser sessions."
                            icon="☁️"
                        />
                        <FeatureCard
                            title="Smart Sorting"
                            desc="Automatic organization based on priority, deadlines, and project context."
                            icon="🧠"
                        />
                        <FeatureCard
                            title="Global Stats"
                            desc="Comprehensive insights into your performance and focus distribution."
                            icon="⚡"
                        />
                    </div>
                </div>
            </section>

            {/* Modern CTA */}
            <section style={{ padding: '8rem 0' }}>
                <div className="container">
                    <div style={{
                        background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.05), rgba(129, 140, 248, 0.05))',
                        borderRadius: '3rem', padding: '6rem 4rem', textAlign: 'center',
                        border: '1px solid var(--border-color)', position: 'relative'
                    }}>
                        <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Start building your <span className="gradient-text">future.</span></h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '500px', margin: '0 auto 3rem', fontSize: '1.1rem' }}>
                            Join a community of high-performers. Elevate your potential with TaskFlow today.
                        </p>
                        <Link href="/signup">
                            <button className="btn-primary" style={{ padding: '1.25rem 3.5rem', fontSize: '1.1rem' }}>
                                Create Free Account
                            </button>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

function FeatureCard({ title, desc, icon }: { title: string, desc: string, icon: string }) {
    return (
        <motion.div
            whileHover={{ y: -10, borderColor: 'var(--accent-blue)' }}
            style={{
                background: 'var(--bg-card)', padding: '3rem', borderRadius: '1.5rem',
                border: '1px solid var(--border-color)',
                cursor: 'default'
            }}
        >
            <div style={{ fontSize: '3rem', marginBottom: '2rem', opacity: 0.8 }}>{icon}</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem' }}>{title}</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}>{desc}</p>
        </motion.div>
    )
}
