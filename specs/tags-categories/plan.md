# Plan: Phase II & III Implementation (Revised)

## 1. Phase II: Advanced Web Features
- **Frontend Architecture**: Migrate `todo-app` to Next.js App Router.
- **Auth**: Implement Better Auth with JWT plugin.
- **Database**: Migrate from SQLite to Neon Serverless PostgreSQL.
- **Features**: Implement Tags, Categories, Advanced Sorting, and Recurring logic.

## 2. Phase III: AI-Powered Chatbot (MCP + Agents)
### 2.1 Backend Architecture
- **Stateless Agent**: The FastAPI endpoint `/api/{user_id}/chat` will:
    1. Fetch `Conversation` history and `Message` logs from Neon DB.
    2. Initialize `OpenAI Agents SDK`.
    3. Bind the Agent to a stateless **MCP Server**.
- **MCP Server**: 
    - Exposes tools: `add_task`, `list_tasks`, `complete_task`, `delete_task`, `update_task`.
    - Tools interact directly with the `Task` table in PostgreSQL.
- **Models**:
    - `Conversation`: Links a user to a chat session.
    - `Message`: Stores the chat history for context retrieval.

### 2.2 Frontend Integration
- **OpenAI ChatKit**: Use its components for the conversation UI.
- **Real-time Updates**: The dashboard should reflect changes made by the AI (via intent-based state refresh).

## 3. Deployment (Preparation)
- Ensure all secrets (`BETTER_AUTH_SECRET`, `OPENAI_API_KEY`) are managed via environment variables.
- Domain allowlisting for ChatKit.
