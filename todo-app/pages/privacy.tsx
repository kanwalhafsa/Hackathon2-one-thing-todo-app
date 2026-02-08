import type { NextPage } from 'next'

const Privacy: NextPage = () => {
    return (
        <div style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', color: '#cbd5e1' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'white' }}>Privacy Policy</h1>
            <p>Last updated: {new Date().toLocaleDateString()}</p>

            <h2 style={{ marginTop: '2rem', color: 'white' }}>1. Data Collection</h2>
            <p>We collect your email and tasks to provide the service. We do not sell your data.</p>

            <h2 style={{ marginTop: '2rem', color: 'white' }}>2. Security</h2>
            <p>Your password is hashed using bcrypt and is never stored in plain text.</p>
        </div>
    )
}

export default Privacy
