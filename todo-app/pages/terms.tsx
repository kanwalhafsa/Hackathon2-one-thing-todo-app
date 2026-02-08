import type { NextPage } from 'next'

const Terms: NextPage = () => {
    return (
        <div style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', color: '#cbd5e1' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'white' }}>Terms of Service</h1>
            <p>Last updated: {new Date().toLocaleDateString()}</p>

            <h2 style={{ marginTop: '2rem', color: 'white' }}>1. Introduction</h2>
            <p>Welcome to One Thing. By accessing our website, you agree to be bound by these terms.</p>

            <h2 style={{ marginTop: '2rem', color: 'white' }}>2. Usage</h2>
            <p>You agree to use this application for productivity purposes only.</p>
        </div>
    )
}

export default Terms
