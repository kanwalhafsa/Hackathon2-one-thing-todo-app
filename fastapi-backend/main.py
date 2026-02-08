from fastapi import FastAPI, HTTPException, Depends, status, Query, Request
from sqlmodel import SQLModel, Field, Session, create_engine, select
from typing import Optional, List
import datetime
import os
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware
from passlib.context import CryptContext
from jose import JWTError, jwt
from pydantic import BaseModel
from fastapi.security import OAuth2PasswordBearer
from fastapi.responses import RedirectResponse
from authlib.integrations.starlette_client import OAuth
import google.generativeai as genai
import json

# Load .env
load_dotenv()

# --- CONFIGURATION ---
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./database.db")
SECRET_KEY = os.getenv("SECRET_KEY", "mysecretkey")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30
GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")
GOOGLE_CLIENT_SECRET = os.getenv("GOOGLE_CLIENT_SECRET")
GITHUB_CLIENT_ID = os.getenv("GITHUB_CLIENT_ID")
GITHUB_CLIENT_SECRET = os.getenv("GITHUB_CLIENT_SECRET")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Initialize Gemini
genai.configure(api_key=GEMINI_API_KEY)

# --- MODELS ---
class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    priority: str = "Medium" # High, Medium, Low
    status: str = "Pending" # Pending, In Progress, Completed
    category: Optional[str] = "Personal"
    tags: Optional[str] = "" # Comma-separated tags
    is_recurring: bool = False
    recurrence_interval: Optional[str] = None # daily, weekly, monthly
    due_date: Optional[str] = None
    created_at: datetime.datetime = Field(default_factory=datetime.datetime.now)
    owner_id: Optional[int] = Field(default=None) 

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)
    hashed_password: Optional[str] = None # Optional for OAuth users
    full_name: Optional[str] = None
    auth_provider: str = "local" # local, google, facebook

class Conversation(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int
    created_at: datetime.datetime = Field(default_factory=datetime.datetime.now)
    updated_at: datetime.datetime = Field(default_factory=datetime.datetime.now)

class Message(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    conversation_id: int = Field(foreign_key="conversation.id")
    user_id: int
    role: str # user, assistant
    content: str
    created_at: datetime.datetime = Field(default_factory=datetime.datetime.now)

# --- DATABASE ---
engine = create_engine(DATABASE_URL)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session

# --- AUTH SECURITY ---
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

def get_current_user(token: str = Depends(oauth2_scheme), session: Session = Depends(get_session)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        user = session.exec(select(User).where(User.email == email)).first()
        if user is None:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except JWTError:
        raise HTTPException(status_code=401, detail="Could not validate credentials")

# --- SCHEMAS (Pydantic) ---
class UserCreate(BaseModel):
    email: str
    password: str
    full_name: Optional[str] = None

class UserLogin(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class TaskUpdate(SQLModel):
    title: Optional[str] = None
    priority: Optional[str] = None
    status: Optional[str] = None
    category: Optional[str] = None
    tags: Optional[str] = None
    is_recurring: Optional[bool] = None
    recurrence_interval: Optional[str] = None
    due_date: Optional[str] = None

class Stats(BaseModel):
    pending: int
    in_progress: int
    completed: int
    total: int

class ChatRequest(BaseModel):
    message: str
    conversation_id: Optional[int] = None

# --- DATABASE ---

# --- AUTH UTILS ---
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.datetime.utcnow() + datetime.timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# --- APP ---
app = FastAPI(title="TaskFlow API", version="1.0.0")

# Middleware
app.add_middleware(SessionMiddleware, secret_key=SECRET_KEY)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# OAuth Setup
oauth = OAuth()
oauth.register(
    name='google',
    client_id=GOOGLE_CLIENT_ID,
    client_secret=GOOGLE_CLIENT_SECRET,
    server_metadata_url='https://accounts.google.com/.well-known/openid-configuration',
    client_kwargs={'scope': 'openid email profile'}
)
oauth.register(
    name='github',
    client_id=GITHUB_CLIENT_ID,
    client_secret=GITHUB_CLIENT_SECRET,
    access_token_url='https://github.com/login/oauth/access_token',
    access_token_params=None,
    authorize_url='https://github.com/login/oauth/authorize',
    authorize_params=None,
    api_base_url='https://api.github.com/',
    client_kwargs={'scope': 'user:email'},
)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

# --- AUTH ENDPOINTS ---
@app.post("/auth/signup", response_model=Token)
def signup(user: UserCreate, session: Session = Depends(get_session)):
    db_user = session.exec(select(User).where(User.email == user.email)).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = get_password_hash(user.password)
    new_user = User(email=user.email, hashed_password=hashed_password, full_name=user.full_name)
    session.add(new_user)
    session.commit()
    session.refresh(new_user)
    
    access_token = create_access_token(data={"sub": new_user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/auth/login", response_model=Token)
def login(user: UserLogin, session: Session = Depends(get_session)):
    db_user = session.exec(select(User).where(User.email == user.email)).first()
    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    if not db_user.hashed_password:
        raise HTTPException(status_code=400, detail="Please login using the social provider you signed up with.")

    if not verify_password(user.password, db_user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    access_token = create_access_token(data={"sub": db_user.email})
    return {"access_token": access_token, "token_type": "bearer"}

# --- OAUTH ENDPOINTS ---
@app.get("/auth/google/login")
async def google_login(request: Request):
    # Important: Create redirect URI. 
    # Must match Authorized Redirect URI in Google Console exactly.
    redirect_uri = request.url_for('google_callback')
    return await oauth.google.authorize_redirect(request, redirect_uri)

@app.get("/auth/google/callback")
async def google_callback(request: Request, session: Session = Depends(get_session)):
    try:
        token = await oauth.google.authorize_access_token(request)
        user_info = token.get('userinfo')
        if not user_info:
             # Sometimes it's inside 'id_token' depending on scope
             user_info = await oauth.google.parse_id_token(request, token)
        
        email = user_info.get('email')
        name = user_info.get('name')
        
        # Check if user exists
        db_user = session.exec(select(User).where(User.email == email)).first()
        if not db_user:
            # Create new user via OAuth
            new_user = User(
                email=email, 
                full_name=name, 
                auth_provider='google', 
                hashed_password=None # No password for OAuth users
            )
            session.add(new_user)
            session.commit()
            session.refresh(new_user)
        
        # Create JWT Access Token
        access_token = create_access_token(data={"sub": email})
        
        # Redirect to Frontend with token (Not secure for production, but okay for hackathon)
        # Ideally, set a secure cookie or return a page that saves token to localStorage
        return RedirectResponse(f"http://localhost:3000/auth-success?token={access_token}&email={email}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
        
@app.get("/auth/github/login")
async def github_login(request: Request):
    redirect_uri = request.url_for('github_callback')
    return await oauth.github.authorize_redirect(request, redirect_uri)

@app.get("/auth/github/callback")
async def github_callback(request: Request, session: Session = Depends(get_session)):
    try:
        token = await oauth.github.authorize_access_token(request)
        resp = await oauth.github.get('user', token=token)
        user_info = resp.json()
        
        # GitHub might not provide email directly in 'user' if private
        email = user_info.get('email')
        if not email:
            emails_resp = await oauth.github.get('user/emails', token=token)
            emails = emails_resp.json()
            email = next(e['email'] for e in emails if e['primary'])

        name = user_info.get('name') or user_info.get('login')
        
        db_user = session.exec(select(User).where(User.email == email)).first()
        if not db_user:
            new_user = User(
                email=email, 
                full_name=name, 
                auth_provider='github', 
                hashed_password=None
            )
            session.add(new_user)
            session.commit()
            session.refresh(new_user)
        
        access_token = create_access_token(data={"sub": email})
        return RedirectResponse(f"http://localhost:3000/auth-success?token={access_token}&email={email}")
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
        
from fastapi.responses import RedirectResponse # Import needed here or at top

# --- TASK ENDPOINTS ---
@app.get("/tasks", response_model=List[Task])
def get_tasks(
    status: Optional[str] = None,
    priority: Optional[str] = None,
    search: Optional[str] = None,
    session: Session = Depends(get_session)
):
    query = select(Task)
    
    if status:
        query = query.where(Task.status == status)
    if priority:
        query = query.where(Task.priority == priority)
    if search:
        query = query.where(Task.title.contains(search))
        
    query = query.order_by(Task.due_date, Task.created_at.desc())
    
    tasks = session.exec(query).all()
    return tasks

@app.post("/tasks", response_model=Task)
def create_task(task: Task, session: Session = Depends(get_session)):
    session.add(task)
    session.commit()
    session.refresh(task)
    return task

@app.patch("/tasks/{task_id}", response_model=Task)
def update_task(task_id: int, task_update: TaskUpdate, session: Session = Depends(get_session)):
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    task_data = task_update.dict(exclude_unset=True)
    for key, value in task_data.items():
        setattr(task, key, value)
        
    # Handle Recurring Logic
    if task.status == "Completed" and task.is_recurring and task.recurrence_interval:
        new_due_date = None
        if task.due_date:
            current_due = datetime.datetime.fromisoformat(task.due_date.replace('Z', '+00:00'))
            if task.recurrence_interval == "daily":
                new_due_date = current_due + datetime.timedelta(days=1)
            elif task.recurrence_interval == "weekly":
                new_due_date = current_due + datetime.timedelta(weeks=1)
            elif task.recurrence_interval == "monthly":
                # Simple monthly increment
                new_due_date = current_due + datetime.timedelta(days=30)
            
            if new_due_date:
                new_task = Task(
                    title=task.title,
                    priority=task.priority,
                    status="Pending",
                    category=task.category,
                    tags=task.tags,
                    is_recurring=True,
                    recurrence_interval=task.recurrence_interval,
                    due_date=new_due_date.isoformat(),
                    owner_id=task.owner_id
                )
                session.add(new_task)

    session.add(task)
    session.commit()
    session.refresh(task)
    return task

@app.delete("/tasks/{task_id}")
def delete_task(task_id: int, session: Session = Depends(get_session)):
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    session.delete(task)
    session.commit()
    return {"ok": True}

# --- STATS ENDPOINT ---
@app.get("/stats", response_model=Stats)
def get_stats(session: Session = Depends(get_session)):
    tasks = session.exec(select(Task)).all()
    pending = len([t for t in tasks if t.status == "Pending"])
    in_progress = len([t for t in tasks if t.status == "In Progress"])
    completed = len([t for t in tasks if t.status == "Completed"])
    return {
        "pending": pending, 
        "in_progress": in_progress, 
        "completed": completed, 
        "total": len(tasks)
    }

@app.post("/chat")
async def chat(request: ChatRequest, session: Session = Depends(get_session)):
    # Try to get user from token, fallback to 1 for demo/guest
    user_id = 1
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        try:
            token = auth_header.split(" ")[1]
            payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
            email = payload.get("sub")
            user = session.exec(select(User).where(User.email == email)).first()
            if user:
                user_id = user.id
        except:
            pass
    
    # 2. Get or create conversation
    if not request.conversation_id:
        conversation = Conversation(user_id=user_id)
        session.add(conversation)
        session.commit()
        session.refresh(conversation)
        conversation_id = conversation.id
    else:
        conversation_id = request.conversation_id

    # 3. Save user message
    user_msg = Message(conversation_id=conversation_id, user_id=user_id, role="user", content=request.message)
    session.add(user_msg)
    session.commit()
    
    # 4. Fetch history for Gemini
    history = session.exec(select(Message).where(Message.conversation_id == conversation_id).order_by(Message.created_at)).all()
    
    # Separate history into system and chat parts
    # Gemini uses a specific chat session format
    chat_history = []
    for m in history[:-1]: # All except the current message
        role = "user" if m.role == "user" else "model"
        chat_history.append({"role": role, "parts": [m.content]})

    # 5. Define Tools for Gemini
    def add_task(title: str, priority: str = "Medium", category: str = "Personal") -> str:
        """Add a new task to the todo list."""
        with Session(engine) as tool_session:
            new_task = Task(
                title=title,
                priority=priority,
                category=category,
                owner_id=user_id
            )
            tool_session.add(new_task)
            tool_session.commit()
            return f"Task '{title}' added successfully."

    def list_tasks() -> str:
        """List all current tasks for the user."""
        with Session(engine) as tool_session:
            tasks = tool_session.exec(select(Task).where(Task.owner_id == user_id)).all()
            if not tasks:
                return "No tasks found."
            return "Found tasks: " + ", ".join([t.title for t in tasks])

    # 6. Initialize Gemini Model with Tools
    model = genai.GenerativeModel(
        model_name='gemini-1.5-flash',
        tools=[add_task, list_tasks],
        system_instruction="You are TaskFlow AI, a productivity assistant. Help users manage tasks. Respond in the same language as the user (Urdu/English). Be concise."
    )

    try:
        # Start chat session
        chat_session = model.start_chat(history=chat_history)
        
        # Send message
        response = chat_session.send_message(request.message)
        
        # Handle function calls if any
        if response.candidates[0].content.parts[0].function_call:
            # Gemini handles the tool execution flow automatically if configured, 
            # but for manual control/DB access we process it here or let the SDK handle it.
            # Here we let the model's automatic tool calling mechanism work.
            ai_content = response.text
        else:
            ai_content = response.text

        # 7. Save AI response
        ai_msg = Message(conversation_id=conversation_id, user_id=user_id, role="assistant", content=ai_content)
        session.add(ai_msg)
        session.commit()
        
        return {"content": ai_content, "conversation_id": conversation_id}
        
    except Exception as e:
        print(f"Gemini Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))