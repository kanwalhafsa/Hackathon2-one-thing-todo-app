"use client";

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function AuthSuccessContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        if (!searchParams) return;
        const token = searchParams.get('token');
        const email = searchParams.get('email');

        if (token) {
            localStorage.setItem('token', token);
            if (email) localStorage.setItem('one_thing_user', email);
            setTimeout(() => router.push('/tasks'), 500);
        } else {
            setTimeout(() => router.push('/login'), 1000);
        }
    }, [router, searchParams]);

    return (
        <div style={{
            display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center',
            height: '100vh'
        }}>
            <div style={{
                width: '40px', height: '40px',
                border: '3px solid var(--border-color)', borderTopColor: 'var(--accent-blue)',
                borderRadius: '50%', animation: 'spin 1s linear infinite',
                marginBottom: '1rem'
            }}></div>
            <p style={{ color: 'var(--text-secondary)' }}>Logging you in...</p>
            <style>{`
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}

export default function AuthSuccessPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <AuthSuccessContent />
        </Suspense>
    );
}
