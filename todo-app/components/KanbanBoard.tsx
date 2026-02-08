import React, { useState, useEffect } from 'react';
import { DragDropContext, Draggable, DropResult } from '@hello-pangea/dnd';
import { StrictModeDroppable } from './StrictModeDroppable';

interface Task {
    id: number;
    title: string;
    priority: string;
    status: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001';

const KanbanBoard = () => {
    const [tasks, setTasks] = useState<Task[]>([]);

    const fetchTasks = async () => {
        try {
            const res = await fetch(`${API_BASE}/tasks`);
            const data = await res.json();
            if (Array.isArray(data)) setTasks(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const onDragEnd = async (result: DropResult) => {
        if (!result.destination) return;

        const { source, destination, draggableId } = result;

        if (source.droppableId !== destination.droppableId) {
            let newStatus = 'Pending';
            if (destination.droppableId === 'progress-col') newStatus = 'In Progress';
            if (destination.droppableId === 'done-col') newStatus = 'Completed';

            // Optimistic Update
            const updatedTasks = tasks.map(t => {
                if (t.id.toString() === draggableId) {
                    return { ...t, status: newStatus };
                }
                return t;
            });
            setTasks(updatedTasks);

            // Backend Update
            try {
                await fetch(`${API_BASE}/tasks/${draggableId}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ status: newStatus })
                });
            } catch (error) {
                console.error("Failed to update status", error);
                fetchTasks(); // Rollback on error
            }
        }
    };

    const pendingTasks = tasks.filter(t => t.status === 'Pending');
    const progressTasks = tasks.filter(t => t.status === 'In Progress');
    const doneTasks = tasks.filter(t => t.status === 'Completed');

    const Column = ({ title, tasks, id, color }: { title: string, tasks: Task[], id: string, color: string }) => (
        <StrictModeDroppable droppableId={id}>
            {(provided) => (
                <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    style={{ flex: 1, minWidth: '280px', background: 'rgba(30, 41, 59, 0.5)', borderRadius: '12px', padding: '1rem' }}
                >
                    <h3 style={{ margin: '0 0 1rem 0', color: color }}>{title} ({tasks.length})</h3>
                    {tasks.map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                            {(provided) => (
                                <div
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    {...provided.dragHandleProps}
                                    style={{
                                        userSelect: 'none',
                                        padding: '16px',
                                        marginBottom: '8px',
                                        backgroundColor: '#1e293b',
                                        color: 'white',
                                        borderRadius: '8px',
                                        border: '1px solid #334155',
                                        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                                        ...provided.draggableProps.style
                                    }}
                                >
                                    <div style={{ fontWeight: 600 }}>{task.title}</div>
                                    <div style={{ fontSize: '0.8rem', marginTop: '4px', color: '#64748b' }}>
                                        {task.priority} Priority
                                    </div>
                                </div>
                            )}
                        </Draggable>
                    ))}
                    {provided.placeholder}
                </div>
            )}
        </StrictModeDroppable>
    );

    return (
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem', overflowX: 'auto', paddingBottom: '1rem' }}>
            <DragDropContext onDragEnd={onDragEnd}>
                <Column title="Pending" tasks={pendingTasks} id="pending-col" color="#94a3b8" />
                <Column title="In Progress" tasks={progressTasks} id="progress-col" color="#3b82f6" />
                <Column title="Completed" tasks={doneTasks} id="done-col" color="#10b981" />
            </DragDropContext>
        </div>
    );
};

export default KanbanBoard;

