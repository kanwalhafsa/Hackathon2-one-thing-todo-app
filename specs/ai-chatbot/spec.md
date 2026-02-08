# Spec: Phase III - AI-Powered Todo Chatbot

## 1. Description
Implementation of a conversational AI assistant that can manage the user's todo list using natural language. This fulfills Phase III of the hackathon requirements.

## 2. Requirements
- **Conversational UI**: A chat window on the frontend using **OpenAI ChatKit** (hosted or integrated).
- **Stateless Architecture**: The backend holds no session state; all history is persisted in PostgreSQL.
- **Agentic Logic**: Use **OpenAI Agents SDK** for intent parsing and tool orchestration.
- **MCP Server**: Official **MCP SDK** to expose task operations as tools.
- **Data Models**:
    - `Conversation`: `user_id`, `id`, `created_at`, `updated_at`.
    - `Message`: `user_id`, `id`, `conversation_id`, `role`, `content`, `created_at`.
- **Natural Language Support**: Full CRUD via chat.
- **Urdu & Voice (Bonus)**: Multi-language support and Speech-to-Text.

## 3. MCP Tools Specification
- `add_task(user_id, title, description)`
- `list_tasks(user_id, status)`
- `complete_task(user_id, task_id)`
- `delete_task(user_id, task_id)`
- `update_task(user_id, task_id, title, description)`

## 4. Technology Stack
- **Frontend**: Next.js 16+ (App Router), OpenAI ChatKit.
- **Backend**: FastAPI, OpenAI Agents SDK, Official MCP SDK.
- **Database**: Neon Serverless PostgreSQL (SQLModel).
- **Auth**: Better Auth (JWT Plugin).

## 4. Interaction Flow
1. User types "Remind me to call Mom at 5 PM."
2. Frontend sends message to `/chat` endpoint.
3. Backend Agent parses intent.
4. Agent calls `add_task` tool (via MCP).
5. Agent confirms: "I've added 'Call Mom' with a due time of 5 PM today."
6. Frontend updates the Task List automatically (via polling or event).
