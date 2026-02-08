"use client";

import { motion } from 'framer-motion';

export default function AboutPage() {
    return (
        <div className="container" style={{ padding: '8rem 0' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{ textAlign: 'center', marginBottom: '6rem' }}
            >
                <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>
                    About <span className="gradient-text">TaskFlow.</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
                    Productivity isn't about doing everything—it's about doing the <strong>right thing</strong>.
                    We built TaskFlow to help you cut through the noise and focus on what truly matters.
                </p>
            </motion.div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <AboutCard
                    icon="🎯"
                    title="Focus First"
                    description="Highlight your single most important task to achieve flow and momentum without distraction."
                />
                <AboutCard
                    icon="⚡"
                    title="Instant Speed"
                    description="Built with the latest technologies like Next.js App Router and FastAPI for a lightning-fast experience."
                />
                <AboutCard
                    icon="💎"
                    title="Premium Simplicity"
                    description="A clean, dark interface designed for specialists who value aesthetics and functional perfection."
                />
            </div>
        </div>
    );
}

function AboutCard({ icon, title, description }: { icon: string, title: string, description: string }) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="glass-effect"
            style={{ padding: '3rem', borderRadius: '1.5rem', border: '1px solid var(--border-color)' }}
        >
            <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{icon}</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem' }}>{title}</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{description}</p>
        </motion.div>
    );
}
