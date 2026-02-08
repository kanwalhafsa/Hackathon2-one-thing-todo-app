import { useState, useEffect } from 'react';

const FocusTimer = () => {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let interval: NodeJS.Timeout | null = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            // Optional: Play sound or verify confetti here
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive, timeLeft]);

    const toggleTimer = () => setIsActive(!isActive);
    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(25 * 60);
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div style={{
            textAlign: 'center',
            margin: '2rem 0',
            padding: '1.5rem',
            background: 'rgba(50, 145, 255, 0.05)',
            border: '1px solid rgba(50, 145, 255, 0.2)',
            borderRadius: '12px'
        }}>
            <h3 style={{ margin: '0 0 1rem 0', color: '#3291ff', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Focus Mode
            </h3>
            <div style={{ fontSize: '3.5rem', fontWeight: '800', fontFamily: 'monospace', marginBottom: '1rem', color: '#fff' }}>
                {formatTime(timeLeft)}
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button
                    onClick={toggleTimer}
                    style={{
                        padding: '10px 25px',
                        borderRadius: '50px',
                        border: 'none',
                        background: isActive ? '#333' : '#3291ff',
                        color: 'white',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}
                >
                    {isActive ? 'Pause' : 'Start Focus'}
                </button>
                <button
                    onClick={resetTimer}
                    style={{
                        padding: '10px 15px',
                        borderRadius: '50px',
                        border: '1px solid #333',
                        background: 'transparent',
                        color: '#888',
                        cursor: 'pointer'
                    }}
                >
                    Reset
                </button>
            </div>
        </div>
    );
};

export default FocusTimer;
