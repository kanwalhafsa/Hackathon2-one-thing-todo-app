import Link from 'next/link';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: 'var(--bg-main)',
            borderTop: '1px solid var(--border-color)',
            padding: '6rem 0 3rem',
            marginTop: 'auto'
        }}>
            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '4rem',
                marginBottom: '5rem'
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <h4 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{
                            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
                            width: '32px', height: '32px', borderRadius: '8px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'white', fontSize: '1.2rem'
                        }}>❖</span>
                        <span className="gradient-text">TaskFlow</span>
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, maxWidth: '320px', fontSize: '0.95rem' }}>
                        The next-generation productivity tool designed for speed, focus, and collaboration. Build your workflow with precision.
                    </p>
                </div>

                <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>Platform</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <li><Link href="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Overview</Link></li>
                        <li><Link href="/tasks" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Dashboard</Link></li>
                        <li><Link href="/about" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Changelog</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>Technology</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <li><span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Frontend: Next.js 16</span></li>
                        <li><span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Backend: FastAPI</span></li>
                        <li><span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>API: RESTful / OAuth</span></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>Development</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <li><a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Documentation</a></li>
                        <li><a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>GitHub Repository</a></li>
                    </ul>
                </div>
            </div>

            <div className="container" style={{
                borderTop: '1px solid var(--border-color)',
                paddingTop: '3rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: 'var(--text-muted)',
                fontSize: '0.85rem'
            }}>
                <p>&copy; {new Date().getFullYear()} TaskFlow. Built for the Hackathon.</p>
                <div style={{ display: 'flex', gap: '2rem' }}>
                    <Link href="/privacy" style={{ color: 'var(--text-muted)' }}>Privacy</Link>
                    <Link href="/terms">Terms</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
