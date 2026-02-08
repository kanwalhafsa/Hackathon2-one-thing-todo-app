"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Types
interface Task {
    id: number;
    title: string;
    priority: "High" | "Medium" | "Low";
    status: "Pending" | "In Progress" | "Completed";
    category: string;
    tags: string;
    is_recurring: boolean;
    recurrence_interval?: string;
    due_date?: string;
    created_at: string;
}

interface Stats {
    pending: number;
    in_progress: number;
    completed: number;
    total: number;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8001';

export default function TasksPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [stats, setStats] = useState<Stats>({ pending: 0, in_progress: 0, completed: 0, total: 0 });
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState<string>('All');
    const [filterPriority, setFilterPriority] = useState<string>('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<string>('created_at'); // title, priority, due_date, created_at
    const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');

    // New Task State
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskPriority, setNewTaskPriority] = useState('Medium');
    const [newTaskCategory, setNewTaskCategory] = useState('Personal');
    const [newTaskTags, setNewTaskTags] = useState('');
    const [newTaskDueDate, setNewTaskDueDate] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filterStatus !== 'All') params.append('status', filterStatus);
            if (filterPriority !== 'All') params.append('priority', filterPriority);
            if (debouncedSearchQuery) params.append('search', debouncedSearchQuery);

            const res = await fetch(`${API_BASE}/tasks?${params.toString()}`);
            if (res.ok) {
                let data: Task[] = await res.json();

                // Frontend Sorting logic
                data = sortTasks(data, sortBy);

                setTasks(data);
                fetchStats();
            }
        } catch (error) {
            console.error("Failed to fetch tasks", error);
        } finally {
            setLoading(false);
        }
    };

    const sortTasks = (data: Task[], criterion: string) => {
        return [...data].sort((a, b) => {
            if (criterion === 'title') return a.title.localeCompare(b.title);
            if (criterion === 'priority') {
                const pMap = { 'High': 3, 'Medium': 2, 'Low': 1 };
                return pMap[b.priority] - pMap[a.priority];
            }
            if (criterion === 'due_date') {
                if (!a.due_date) return 1;
                if (!b.due_date) return -1;
                return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
            }
            return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        });
    };

    const fetchStats = async () => {
        try {
            const res = await fetch(`${API_BASE}/stats`);
            if (res.ok) setStats(await res.json());
        } catch (e) { console.error(e); }
    }

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearchQuery(searchQuery);
        }, 500);

        return () => clearTimeout(handler);
    }, [searchQuery]);

    useEffect(() => {
        fetchTasks();
    }, [filterStatus, filterPriority, debouncedSearchQuery, sortBy]);

    const handleAddTask = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        setIsSubmitting(true);
        try {
            const res = await fetch(`${API_BASE}/tasks`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: newTaskTitle,
                    priority: newTaskPriority,
                    category: newTaskCategory,
                    tags: newTaskTags,
                    due_date: newTaskDueDate ? new Date(newTaskDueDate).toISOString() : null,
                    status: 'Pending',
                    is_recurring: false
                })
            });
            if (res.ok) {
                setNewTaskTitle('');
                setNewTaskPriority('Medium');
                setNewTaskCategory('Personal');
                setNewTaskTags('');
                setNewTaskDueDate('');
                fetchTasks();
            }
        } catch (error) { console.error(error); } finally { setIsSubmitting(false); }
    };

    const handleUpdateStatus = async (id: number, newStatus: string) => {
        try {
            const res = await fetch(`${API_BASE}/tasks/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            if (res.ok) {
                setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus as any } : t));
                fetchStats();
            }
        } catch (error) { console.error(error); }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this task?")) return;
        try {
            await fetch(`${API_BASE}/tasks/${id}`, { method: 'DELETE' });
            setTasks(prev => prev.filter(t => t.id !== id));
            fetchStats();
        } catch (error) { console.error(error); }
    };

    const getPriorityStyle = (p: string) => {
        switch (p) {
            case 'High': return { background: 'var(--priority-high)', color: 'var(--priority-high-text)' };
            case 'Low': return { background: 'var(--priority-low)', color: 'var(--priority-low-text)' };
            default: return { background: 'var(--priority-medium)', color: 'var(--priority-medium-text)' };
        }
    };

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Dashboard</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Advanced Task Management & Organization</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sort By</label>
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: '0.5rem', width: '150px' }}>
                            <option value="created_at">Latest</option>
                            <option value="title">Title (A-Z)</option>
                            <option value="priority">Priority</option>
                            <option value="due_date">Due Date</option>
                        </select>
                    </div>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
                <StatCard label="Total Tasks" value={stats.total} />
                <StatCard label="In Progress" value={stats.in_progress} color="var(--accent-blue)" />
                <StatCard label="Completed" value={stats.completed} color="var(--status-completed-text)" />
                <StatCard label="Pending" value={stats.pending} color="var(--status-pending-text)" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr', gap: '3rem', alignItems: 'start' }}>
                {/* Add Task Sidebar */}
                <aside className="glass-effect" style={{ padding: '2rem', borderRadius: '1.5rem', border: '1px solid var(--border-color)', position: 'sticky', top: '100px' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>Add New Task</h3>
                    <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Task Title</label>
                            <input type="text" placeholder="What needs to be done?" value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)} required />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Priority</label>
                                <select value={newTaskPriority} onChange={(e) => setNewTaskPriority(e.target.value)}>
                                    <option value="High">High</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Low">Low</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Category</label>
                                <select value={newTaskCategory} onChange={(e) => setNewTaskCategory(e.target.value)}>
                                    <option value="Personal">Personal</option>
                                    <option value="Work">Work</option>
                                    <option value="Urgent">Urgent</option>
                                    <option value="Idea">Idea</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Tags (comma separated)</label>
                            <input type="text" placeholder="coding, research..." value={newTaskTags} onChange={(e) => setNewTaskTags(e.target.value)} />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Due Date</label>
                            <input type="date" value={newTaskDueDate} onChange={(e) => setNewTaskDueDate(e.target.value)} />
                        </div>
                        <button type="submit" className="btn-primary" disabled={isSubmitting} style={{ width: '100%', marginTop: '1rem' }}>
                            {isSubmitting ? 'Creating...' : 'Create Task'}
                        </button>
                    </form>
                </aside>

                {/* Task List Main */}
                <main>
                    <div className="glass-effect" style={{ padding: '1.5rem', borderRadius: '1.25rem', marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', border: '1px solid var(--border-color)' }}>
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{ flex: 2, background: 'rgba(255,255,255,0.03)' }}
                        />
                        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={{ flex: 1 }}>
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>Loading Workspace...</div>
                    ) : tasks.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '6rem', background: 'rgba(255,255,255,0.02)', borderRadius: '2rem', border: '1px dashed var(--border-color)' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>🎯</div>
                            <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Clean Slate</h3>
                            <p style={{ color: 'var(--text-muted)' }}>No tasks found. Time to set some goals!</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <AnimatePresence mode="popLayout">
                                {tasks.map((task) => (
                                    <motion.div
                                        key={task.id}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        layout
                                        className="glass-effect"
                                        style={{
                                            padding: '1.5rem', borderRadius: '1.25rem',
                                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                            border: '1px solid var(--border-color)',
                                            position: 'relative', overflow: 'hidden'
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flex: 1 }}>
                                            <button
                                                onClick={() => handleUpdateStatus(task.id, task.status === 'Completed' ? 'Pending' : 'Completed')}
                                                style={{
                                                    width: '26px', height: '26px', borderRadius: '8px',
                                                    border: `2px solid ${task.status === 'Completed' ? 'var(--status-completed-text)' : 'var(--text-muted)'}`,
                                                    background: task.status === 'Completed' ? 'var(--status-completed)' : 'transparent',
                                                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    color: 'var(--status-completed-text)', fontSize: '1rem', flexShrink: 0
                                                }}
                                            >
                                                {task.status === 'Completed' && '✓'}
                                            </button>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                                                    <h4 style={{
                                                        fontSize: '1.1rem', margin: 0,
                                                        textDecoration: task.status === 'Completed' ? 'line-through' : 'none',
                                                        color: task.status === 'Completed' ? 'var(--text-muted)' : 'var(--text-primary)'
                                                    }}>{task.title}</h4>
                                                    <span style={{
                                                        fontSize: '0.65rem', padding: '0.1rem 0.5rem', borderRadius: '1rem',
                                                        background: 'rgba(56, 189, 248, 0.1)', color: 'var(--accent-blue)',
                                                        border: '1px solid rgba(56, 189, 248, 0.2)'
                                                    }}>
                                                        {task.category}
                                                    </span>
                                                </div>
                                                <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem', fontWeight: 700, flexWrap: 'wrap' }}>
                                                    <span style={{ padding: '0.2rem 0.6rem', borderRadius: '4px', ...getPriorityStyle(task.priority) }}>{task.priority}</span>
                                                    <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                        {task.due_date ? `📅 ${new Date(task.due_date).toLocaleDateString()}` : 'No deadline'}
                                                    </span>
                                                    {task.tags && task.tags.split(',').map((tag, idx) => (
                                                        <span key={idx} style={{ color: 'var(--text-muted)', opacity: 0.7 }}>#{tag.trim()}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginLeft: '1rem' }}>
                                            <select
                                                value={task.status}
                                                onChange={(e) => handleUpdateStatus(task.id, e.target.value)}
                                                style={{ padding: '0.4rem', fontSize: '0.8rem', width: 'auto' }}
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="In Progress">In Progress</option>
                                                <option value="Completed">Completed</option>
                                            </select>
                                            <button onClick={() => handleDelete(task.id)} style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '1.4rem' }}>&times;</button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

function StatCard({ label, value, color = 'var(--text-primary)' }: { label: string, value: number, color?: string }) {
    return (
        <motion.div whileHover={{ scale: 1.02 }} className="glass-effect" style={{ padding: '2rem', borderRadius: '1.5rem', textAlign: 'center', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: color, marginBottom: '0.5rem' }}>{value}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', fontWeight: 700 }}>{label}</div>
        </motion.div>
    )
}
