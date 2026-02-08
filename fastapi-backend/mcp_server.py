from mcp.server.fastapi import Context
from mcp.server import Server
from sqlmodel import Session, select
from typing import Optional, List
import datetime

# This is a conceptual implementation of the MCP tools.
# In a real setup, these would be registered with the MCP SDK.

class TaskTools:
    def __init__(self, engine):
        self.engine = engine

    async def add_task(self, user_id: int, title: str, priority: str = "Medium", category: str = "Personal", due_date: Optional[str] = None):
        """Add a new task to the user's list."""
        with Session(self.engine) as session:
            new_task = Task(
                title=title,
                priority=priority,
                category=category,
                due_date=due_date,
                owner_id=user_id,
                status="Pending"
            )
            session.add(new_task)
            session.commit()
            session.refresh(new_task)
            return {"status": "success", "task_id": new_task.id, "message": f"Task '{title}' added."}

    async def list_tasks(self, user_id: int, status: Optional[str] = None):
        """List all tasks for a specific user."""
        with Session(self.engine) as session:
            statement = select(Task).where(Task.owner_id == user_id)
            if status:
                statement = statement.where(Task.status == status)
            tasks = session.exec(statement).all()
            return {"status": "success", "tasks": [t.dict() for t in tasks]}

    async def complete_task(self, user_id: int, task_id: int):
        """Mark a task as completed."""
        with Session(self.engine) as session:
            task = session.get(Task, task_id)
            if not task or task.owner_id != user_id:
                return {"status": "error", "message": "Task not found."}
            task.status = "Completed"
            session.add(task)
            session.commit()
            return {"status": "success", "message": f"Task {task_id} completed."}

    async def delete_task(self, user_id: int, task_id: int):
        """Delete a task."""
        with Session(self.engine) as session:
            task = session.get(Task, task_id)
            if not task or task.owner_id != user_id:
                return {"status": "error", "message": "Task not found."}
            session.delete(task)
            session.commit()
            return {"status": "success", "message": f"Task {task_id} deleted."}
