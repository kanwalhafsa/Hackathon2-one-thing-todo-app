---
id: 1
title: One Thing Todo App Phase I Constitution
stage: constitution
date: 2025-12-30
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: <unknown>
command: /sp.constitutions
labels: ["project-setup","governance"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md (modified)
tests:

---

## Prompt

```text
# Project Constitution: One Thing Todo App (Phase I)

## 1. Project Overview and Purpose
The "One Thing" Todo App is a console-based task management application designed to enhance user productivity by promoting a "focus-first" philosophy. Its primary purpose is to help users identify and concentrate on their single most important task, thereby streamlining their workflow and achieving clarity. This Phase I implementation establishes the foundational task management features.

## 2. Core Principles
- **Focus First**: Always highlight the single most important task ("One Thing") to guide user attention.
- **Simplicity**: Maintain a clean, intuitive, and easy-to-use console interface. Avoid unnecessary complexity in features and interactions.
- **Modularity**: Design the codebase with clear separation of concerns to facilitate future enhancements and refactoring.
- **Future Scalability**: Build with an awareness that the system will evolve beyond an in-memory console application, laying groundwork for potential web, database, and AI integrations.

## 3. Scope of Phase I
Phase I focuses on the core console-based application with in-memory task storage.
- **In Scope**:
    - Task creation (title, priority, optional notes, optional due date).
    - Task viewing (all tasks, "One Thing").
    - Task modification (title, priority, notes, due date).
    - Task status toggling (Pending/Done).
    - Task deletion.
    - Sorting and display logic for "One Thing" (highest priority pending, then earliest added).
    - Clear, menu-driven console interface.
- **Out of Scope**:
    - Persistent storage (database, file I/O).
    - Web interface or API.
    - AI integration for task prioritization or suggestions.
    - User authentication or multi-user support.
    - Complex reporting or analytics.

## 4. High-Level Feature List
- Add Task: Title, Priority (High/Medium/Low), optional Notes, optional Due Date.
- Delete Task: By ID or Title.
- Update Task: Modify Title, Priority, Notes, Due Date.
- Mark as Complete: Toggle task status (Pending/Done).
- View All Tasks: Sorted by Priority (High > Medium > Low) then by creation date (earliest first).
- Show One Thing: Displays the highest priority pending task (with tie-breaking by creation date).
- Highlight Overdue Tasks: Visual indication for tasks past their due date.

## 5. Data Ownership and In-Memory Constraint
All task data will reside solely in the application's memory for Phase I. There will be no external data persistence mechanisms. This constraint simplifies initial development and allows for rapid iteration during the hackathon. Data will be lost upon application termination.

## 6. User Interaction Philosophy
The application will provide a friendly, simple, and productivity-focused user experience. Prompts will be clear, feedback immediate, and navigation straightforward to ensure users can manage their tasks with minimal cognitive overhead. The interface should feel empowering, helping users regain control over their task lists.

## 7. Future Evolution Statement
This Phase I console application is explicitly designed as the foundation for a more advanced system. Future phases are envisioned to include a robust web interface, persistent data storage (e.g., SQLite, PostgreSQL), and advanced AI capabilities for intelligent task prioritization, natural language interaction, and predictive scheduling, transforming "One Thing" into a comprehensive, AI-powered productivity tool.
```

## Response snapshot

```text
The project constitution has been initialized to Version 1.0.0. This is the initial creation of the constitution for "One Thing" Todo App (Phase I).

Files flagged for manual follow-up to ensure consistency with the new constitution:
*   .specify/templates/plan-template.md
*   .specify/templates/spec-template.md
*   .specify/templates/tasks-template.md
*   .specify/templates/commands/*.md
*   README.md
*   docs/quickstart.md (Note: This file does not exist and cannot be updated.)
*   The RATIFICATION_DATE in .specify/memory/constitution.md needs to be updated when the original adoption date is known.

Suggested commit message:
docs: initialize constitution to v1.0.0 (One Thing Todo App Phase I)
```

## Outcome

- ✅ Impact: Project constitution for "One Thing" Todo App (Phase I) created and saved.
- 🧪 Tests: N/A
- 📁 Files: .specify/memory/constitution.md modified.
- 🔁 Next prompts: Continue with project development based on the constitution.
- 🧠 Reflection: The constitution now provides a clear overview, core principles, scope, and feature list for Phase I, laying the groundwork for future scalability.

## Evaluation notes (flywheel)

- Failure modes observed: `create-phr.sh` script not found, requiring manual PHR creation.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Ensure `create-phr.sh` script exists and is executable in future setups.
