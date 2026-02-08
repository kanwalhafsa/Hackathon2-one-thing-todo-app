# Spec: Phase II Advanced Features - Tags, Categories & Recurring Tasks

## 1. Description
This specification details the expansion of the Phase II Full-Stack Web App to include organizational features (tags/categories) and automation (recurring tasks), as per the hackathon requirements.

## 2. Requirements
### 2.1 Tags & Categories
- **Authentication**: Implement Better Auth with JWT plugin. Both Frontend and Backend share `BETTER_AUTH_SECRET`.
- **Database**: Port from SQLite to Neon Serverless PostgreSQL using SQLModel.
- **Frontend Architecture**: Transition to Next.js 16+ App Router for modern state management.
- **API Structure**: Enforce `/api/{user_id}/tasks` pattern with JWT verification.
- **Functionality**:
    - Add task, Delete task, Update task, View list, Toggle completion.
    - Tags & Categories (from previous intermediate requirements).
    - Advanced Sorting & Recurring tasks.

### 2.2 Advanced Sorting
- **User Story**: As a user, I want to sort my tasks alphabetically or by due date.
- **Functionality**:
    - Add frontend controls to sort by: Priority (High-Low), Due Date (Asc-Desc), Title (A-Z).

### 2.3 Recurring Tasks
- **User Story**: As a user, I want some tasks to repeat automatically (e.g., "Check emails" every day).
- **Functionality**:
    - Add `is_recurring` field and `recurrence_pattern` (Daily, Weekly, Monthly).
    - When a recurring task is completed, a new instance is automatically created with the next due date.

## 3. Data Schema Updates (FastAPI + SQLModel)
- **[MODIFY] Task Table**: 
    - `category`: Optional[str]
    - `tags`: str (stored as comma-separated or separate table - will use JSON/CSV for simplicity in sqlite).
    - `is_recurring`: bool = False
    - `recurrence_interval`: Optional[str] # daily, weekly, monthly

## 4. UI Updates (Next.js)
- **Dashboard**: Use App Router layout for persistent sidebar/navbar.
- **Auth UI**: Use Better Auth components or custom UI integrated with Better Auth client.
- **Task Card**: Display tags as colored badges.
- **API Security**: Middleware in FastAPI to verify JWT tokens from Better Auth.
- **Task Ownership**: Ensure `user_id` in URL matches the decoded JWT `sub`.
