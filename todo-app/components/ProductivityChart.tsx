import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Mon', completed: 2 },
    { name: 'Tue', completed: 4 },
    { name: 'Wed', completed: 3 },
    { name: 'Thu', completed: 6 },
    { name: 'Fri', completed: 4 },
    { name: 'Sat', completed: 5 },
    { name: 'Sun', completed: 3 },
];

const ProductivityChart = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div style={{ height: 300 }} />;

    return (
        <div style={{ width: '100%', height: 300, marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#94a3b8' }}>Weekly Activity</h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <XAxis
                        dataKey="name"
                        stroke="#64748b"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        hide
                    />
                    <Tooltip
                        contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                        cursor={{ fill: 'transparent' }}
                    />
                    <Bar
                        dataKey="completed"
                        fill="#3b82f6"
                        radius={[4, 4, 0, 0]}
                        barSize={30}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ProductivityChart;

