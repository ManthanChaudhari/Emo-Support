# PROJECT PLAN: EMBER
## An AI Companion for Emotional Resilience, Self-Reflection, and Personal Growth

---

## Table of Contents
1. [Executive Summary & Vision](#1-executive-summary--vision)
2. [Target Users, Personas & User Journeys](#2-target-users-personas--user-journeys)
3. [Product Goals & Core Philosophy](#3-product-goals--core-philosophy)
4. [Functional Requirements & Detailed Module Specifications](#4-functional-requirements--detailed-module-specifications)
5. [AI System & RAG Architecture](#5-ai-system--rag-architecture)
6. [Technical Architecture Diagrams](#6-technical-architecture-diagrams)
7. [Database Schema Design (PostgreSQL + pgvector)](#7-database-schema-design-postgresql--pgvector)
8. [Backend Architecture & API Endpoints](#8-backend-architecture--api-endpoints)
9. [Frontend Architecture & Component System](#9-frontend-architecture--component-system)
10. [Security, Privacy, and PII Handling](#10-security-privacy-and-pii-handling)
11. [UX Principles & Design System](#11-ux-principles--design-system)
12. [Project Folder Structure](#12-project-folder-structure)
13. [Development Roadmap & Sprint Planning](#13-development-roadmap--sprint-planning)
14. [Testing & Quality Assurance Strategy](#14-testing--quality-assurance-strategy)
15. [Deployment, DevOps & Observability](#15-deployment-devops--observability)
16. [Future Feature Extensions](#16-future-feature-extensions)
17. [Non-Functional Requirements (NFRs)](#17-non-functional-requirements-nfrs)

---

## 1. Executive Summary & Vision

**Ember** is a production-ready, AI-powered web application designed to help individuals build emotional resilience, navigate emotional setbacks (heartbreak, anxious attachments, loneliness, relationship stress), and rebuild a strong sense of self.

### The Core Mandate (Critical Safety Boundaries)
* **NOT a Therapist**: Ember does not provide therapy, psychoanalysis, or professional mental health treatment.
* **No Diagnostic Capabilities**: Under no circumstances will the AI diagnose clinical conditions (e.g., Major Depressive Disorder, Borderline Personality Disorder, Generalized Anxiety Disorder).
* **Self-Reliance Over Dependency**: The system's prompt architecture, tone, and design are engineered to prevent users from becoming emotionally dependent on the AI companion. Ember acts as a mirror for the user's thoughts, gently redirecting focus to their own goals, values, and healthy daily habits.

---

## 2. Target Users, Personas & User Journeys

### 2.1 Primary Users
* **The Overthinker / Anxious Attacher**: Individuals struggling with modern dating anxieties, hyper-analyzing text messages, fearing abandonment, or suffering from the urge to break boundaries (e.g., sending impulse messages to an ex).
* **The Heartbroken**: Individuals recovering from recent relationship breakups, struggling with grief, nostalgia, or difficulty letting go.
* **The Disconnected Goal-Seeker**: Individuals who feel they have lost their personal goals, hobbies, and identity due to extreme focus on another person.

### 2.2 Secondary Users
* **The High-Stress Professional**: People experiencing work-related burnout or interpersonal conflict seeking a private, neutral sounding board.
* **The Solo Journeyer**: Individuals looking for structured daily self-reflection, emotional tracking, and accountability prompts.

### 2.3 User Personas

#### Persona A: "Anxious Maya" (26, Marketing Specialist)
* **Context**: Maya recently went through a breakup and has an anxious attachment style. She frequently feels the urge to text her ex when lonely at night.
* **Pain Points**: Spirals easily, overanalyzes past conversations, loses sleep, and neglects her fitness/reading goals.
* **How Ember Helps**: Maya uses the **Emergency Pause Mode** to wait out impulses, journals her triggers, and is guided by the AI to redirect her energy back to her goal of reading one book a week.

#### Persona B: "Overthinking Leo" (31, Software Engineer)
* **Context**: Leo finds himself constantly checking if friends or potential partners have read his messages, feeling rejected by late replies.
* **Pain Points**: Ruminates on small social details, experiences frequent stress spikes, and struggles to stay present during work hours.
* **How Ember Helps**: Leo uses **Reflection Exercises** (specifically *Evidence vs. Assumptions*) to ground his thoughts, and logs his emotions to identify weekly trigger patterns.

### 2.4 User Journey Map

```mermaid
graph TD
    A[User Encounters Trigger / Emotional Spike] --> B{Urge to React Impulsively?}
    B -- Yes --> C[Activate Emergency Pause Mode]
    B -- No --> D[Access Daily Dashboard]
    
    C --> C1[15-Minute Countdown & Breathing Exercise]
    C1 --> C2[Interactive AI Reality Check]
    C2 --> C3[Impulse Defused & Logged]
    C3 --> D
    
    D --> E[Daily Emotional Journaling]
    E --> F[Automated Emotion & Trigger Classification]
    F --> G[Update Emotional Timeline & Trends]
    G --> H[AI Recommends Action Plan Linked to Life Goals]
```

---

## 3. Product Goals & Core Philosophy

* **Objective Grounding**: To transform emotional pain from a cycle of rumination into structured self-reflection.
* **Leveraging AI for Context-Aware Care**: Using LLMs to detect emotional spiraling in real-time, retrieve historical logs using vector search, and remind the user of their own words, past progress, and stated life values.
* **The "Anti-Sticky" Philosophy**: Unlike social media SaaS, Ember's UX is designed to minimize screen time. Once a user feels calm or completes a reflection exercise, Ember explicitly prompts them to close the app, go offline, and engage with their physical environment.

---

## 4. Functional Requirements & Detailed Module Specifications

### 4.1 Authentication & User Management
* **Providers**: OAuth2 authentication via NextAuth/Auth.js supporting Email (Magic Links) and Google.
* **Sessions**: Secure HTTP-only cookies, JWT-based sessions, with absolute timeout after 30 days and idle timeout after 12 hours.
* **User Profile**: Configurable onboarding questions (Attachment style profile, core values, sleep patterns, main resilience goals).
* **Data Portability**: Users can export their entire emotional logs, conversations, and journal entries in JSON/CSV, or trigger permanent account deletion (GDPR compliance).

### 4.2 AI Chat Companion
* **Streaming Response**: Powered by Server-Sent Events (SSE) for low latency.
* **Memory Integration**: Injecting compressed context from the vector database (past journals and timeline milestones) into the active context window.
* **Reflection-First Conversation Style**: The AI must not offer direct advice on what the user should do with their life. Instead, it must ask open-ended questions that challenge assumptions, highlight logical fallacies, and request evidence for negative thoughts.
* **Safety Boundaries**: Real-time detection of high-risk phrases (e.g., self-harm, severe clinical depression indicators). If triggered, the system instantly halts the LLM response, displays a static **Crisis Resource Banner**, and records the event in audit logs.

### 4.3 Emotional Journal
* **Structured Prompts**: Daily logging of Mood (1-10 Scale), Energy Level (1-10 Scale), Free Text thoughts, Wins of the day, Lessons learned, and Gratitude targets.
* **Automated Tagging**: Natural language processing extracts themes (e.g., #dating, #career, #family, #self-worth).

### 4.4 Emotion & Trigger Detection
* **Classification Pipeline**: Asynchronous background workers run journal text and chat transcripts through a dedicated categorization step.
* **Target Emotions**: Anxiety, Attachment, Fear, Hope, Loneliness, Confidence, Joy, Anger, Sadness, Regret, Gratitude, Motivation.
* **Trigger Analysis**: Automated tracking of situational variables (e.g., "social media check," "ex replied," "lonely evening") correlated with emotional drops.

### 4.5 Emotional Timeline
* **Historical Mapping**: A timeline interface displaying significant emotional events (breakups, new jobs, anxiety milestones).
* **AI Reference Capability**: The AI retrieves events from this timeline during conversation to remind the user: *"You felt similarly on March 12th, but you got through it by focusing on your art class. Would you like to do that today?"*

### 4.6 Goal Tracker & Purpose Recovery
* **Goal Categorization**: Career, Fitness, Learning, Relationships, Self-Care.
* **Recovery Mechanism**: When trigger detection notes a downward trend in mood, the dashboard highlights the **Purpose Recovery Widget**, resurfacing user-defined goals and actionable tiny habits (e.g., "Drink 3 liters of water," "Walk outside for 20 minutes").

### 4.7 Reflection Exercises
* **Reality Check**: Users write down a stressful thought; the AI walks them through identifying cognitive distortions (catastrophizing, mind-reading, emotional reasoning).
* **Control Matrix**: Interactive separation of variables into "Things I Can Control" vs. "Things I Cannot Control."
* **Future Self Letter**: Writing letters to oneself 6 months out, stored and delivered dynamically via notification.

### 4.8 Emergency Pause Mode
* **Instant Activation**: Prominently accessible from every page.
* **Behavioral Loop**:
  1. **Lockout**: Inhibits access to the main chat and dashboard.
  2. **15-Minute Timer**: Displays a counting ring with soft, rhythmic color breathing guidance.
  3. **Cognitive Distraction**: Optional small grounding tasks (e.g., "Describe 5 things you can see right now").
  4. **Post-Pause Review**: After 15 minutes, the user logs if the impulse has decreased before unlocking the application.

---

## 5. AI System & RAG Architecture

```
                    +------------------------------------------+
                    |           User Input (Chat/Journal)      |
                    +--------------------+---------------------+
                                         |
                                         v
                    +--------------------+---------------------+
                    |             Safety Layer                 |  --- [High Risk?] ---> [Show Crisis Resource]
                    +--------------------+---------------------+
                                         | [Passed]
                                         v
                    +--------------------+---------------------+
                    |      Trigger & Emotion Classifier       |  ---> [Write to EmotionLogs / Triggers]
                    +--------------------+---------------------+
                                         |
                                         v
                    +--------------------+---------------------+
                    |     Semantic Query + Vector Search       |  ---> [Retrieve from pgvector db]
                    +--------------------+---------------------+
                                         |
                                         v
                    +--------------------+---------------------+
                    |      Context Assembly & Prompt Builder   |  <--- [System Prompts / Goals / Timeline]
                    +--------------------+---------------------+
                                         |
                                         v
                    +--------------------+---------------------+
                    |           LLM (Gemini/OpenAI API)        |
                    +--------------------+---------------------+
                                         |
                                         v
                    +--------------------+---------------------+
                    |        Response Streamed to Client       |
                    +------------------------------------------+
```

### 5.1 Memory Architecture & Vector Retrieval
1. **Embedding Generation**: Every completed journal entry and chat summary is converted into a 1536-dimensional vector using `text-embedding-3-small` or equivalent.
2. **Storage**: Vectors are indexed in PostgreSQL using `pgvector` with HNSW (Hierarchical Navigable Small World) index for low latency search.
3. **Retrieval Strategy**: During chat setup, the system generates a search query from the last three user turns, retrieves top-k similar nodes (journal entries/past logs), reranks them based on relevance and date decay, and appends them as historical context.

---

## 6. Technical Architecture Diagrams

### 6.1 Core System Architecture

```mermaid
graph TD
    UserClient[User Browser - Next.js/React] <-->|HTTPS / WSS / SSE| LoadBalancer[Cloudflare CDN / ALB]
    LoadBalancer <-->|Route Requests| NextAppServer[Next.js App Server on Vercel/AWS ECS]
    
    NextAppServer <-->|Query / Write| MainDB[(PostgreSQL + pgvector)]
    NextAppServer <-->|Cache Sessions / Rate Limit| RedisCache[(Redis Cloud / Upstash)]
    NextAppServer <-->|Read/Write Assets| S3Bucket[(S3 Object Storage)]
    
    NextAppServer <-->|Streaming / Embeddings| AIAPI[Gemini / OpenAI API Platform]
    NextAppServer -->|Async Job Dispatch| BullMQ[BullMQ Job Queue]
    
    BullMQ <-->|Process Jobs| BackgroundWorkers[Node.js Background Workers]
    BackgroundWorkers <-->|Analyze / Sync| MainDB
    BackgroundWorkers <-->|Classify| AIAPI
```

### 6.2 Authentication Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as User Client
    participant App as NextAuth Server
    participant Google as Google Identity Provider
    participant DB as PostgreSQL
    participant Redis as Redis Cache

    User->>App: Click 'Sign in with Google'
    App->>Google: Redirect to Auth Page
    Google-->>User: Present Login Page
    User->>Google: Enter Credentials
    Google-->>App: Redirect with Authorization Code
    App->>Google: Exchange Code for Access/ID Token
    Google-->>App: Return Tokens & User Profile Info
    App->>DB: Check/Create User Record
    DB-->>App: Return User Profile & Role
    App->>Redis: Initialize Session Cache
    App-->>User: Set HTTP-Only Session Cookie & Redirect to Dashboard
```

### 6.3 API Data Flow (Streaming Chat Response)

```mermaid
sequenceDiagram
    autonumber
    actor User as User UI
    participant API as Route Handler (/api/chat)
    participant Redis as Redis Rate Limiter
    participant DB as PostgreSQL (pgvector)
    participant AI as LLM Gateway (Gemini API)

    User->>API: Send Message (Payload: ConversationId, Text)
    API->>Redis: Check Rate Limits (e.g., 60 req/min per User)
    Redis-->>API: Limit OK
    API->>DB: Fetch Active Conversation History & Embeddings (RAG)
    DB-->>API: Return Retreived Past Context & Session Settings
    API->>AI: Send Prompt (System Prompts, Context, History, User Text)
    AI-->>API: Stream Event Tokens (chunk by chunk)
    API-->>User: Send Server-Sent Events (SSE) Stream
    Note over User,API: Connection closed when stream finishes
    API->>DB: Async write new User Message & Assistant Response to DB
```

---

## 7. Database Schema Design (PostgreSQL + pgvector)

```mermaid
erDiagram
    Users ||--o| Profiles : "has one"
    Users ||--o{ Sessions : "manages"
    Users ||--o{ Conversations : "initiates"
    Users ||--o{ EmotionLogs : "logs"
    Users ||--o{ Triggers : "defines"
    Users ||--o{ Goals : "tracks"
    Users ||--o{ JournalEntries : "writes"
    Users ||--o{ AuditLogs : "generates"
    Conversations ||--o{ Messages : "contains"
    JournalEntries ||--o{ AIEmbeddings : "has embeddings"
    Messages ||--o{ AIEmbeddings : "has embeddings"
```

### 7.1 Table Definitions (SQL DDL Representation)

```sql
-- Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- Enums
CREATE TYPE role_type AS ENUM ('USER', 'ADMIN', 'SYSTEM');
CREATE TYPE goal_category_type AS ENUM ('CAREER', 'FITNESS', 'LEARNING', 'RELATIONSHIPS', 'SELF_CARE');
CREATE TYPE reflection_type AS ENUM ('REALITY_CHECK', 'CONTROL_MATRIX', 'FUTURE_SELF', 'GRATITUDE');

-- 1. Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    email_verified TIMESTAMP WITH TIME ZONE,
    image TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 2. Profiles Table
CREATE TABLE profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    attachment_style VARCHAR(50),
    onboarding_completed BOOLEAN DEFAULT FALSE NOT NULL,
    daily_reminder_time TIME,
    timezone VARCHAR(50) DEFAULT 'UTC' NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 3. Sessions Table
CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    session_token VARCHAR(255) UNIQUE NOT NULL,
    expires TIMESTAMP WITH TIME ZONE NOT NULL
);

-- 4. Conversations Table
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255),
    is_archived BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 5. Messages Table
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    role role_type NOT NULL,
    content TEXT NOT NULL,
    safety_flagged BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 6. EmotionLogs Table
CREATE TABLE emotion_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    emotion_name VARCHAR(50) NOT NULL, -- e.g., 'Anxiety', 'Loneliness'
    confidence FLOAT NOT NULL,          -- Value between 0.0 and 1.0
    source_type VARCHAR(20) NOT NULL,    -- 'JOURNAL' or 'CHAT'
    source_id UUID NOT NULL,            -- References JournalEntryId or MessageId
    logged_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 7. Triggers Table
CREATE TABLE triggers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    trigger_name VARCHAR(100) NOT NULL, -- e.g., 'Late replies', 'Ghosting'
    frequency INT DEFAULT 1 NOT NULL,
    last_detected_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 8. Goals Table
CREATE TABLE goals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    category goal_category_type NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE NOT NULL,
    target_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 9. JournalEntries Table
CREATE TABLE journal_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    mood_score INT NOT NULL CHECK (mood_score BETWEEN 1 AND 10),
    energy_score INT NOT NULL CHECK (energy_score BETWEEN 1 AND 10),
    content TEXT NOT NULL,
    gratitude TEXT,
    wins TEXT,
    lessons TEXT,
    tags VARCHAR(50)[] DEFAULT '{}'::VARCHAR(50)[] NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 10. ReflectionExercises Table
CREATE TABLE reflection_exercises (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    exercise_type reflection_type NOT NULL,
    input_data JSONB NOT NULL, -- Flexible structure depending on matrix vs letters
    output_summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 11. AIEmbeddings Table (pgvector)
CREATE TABLE ai_embeddings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    source_type VARCHAR(20) NOT NULL,    -- 'JOURNAL' or 'MESSAGE'
    source_id UUID NOT NULL,
    embedding VECTOR(1536) NOT NULL,    -- Standard length for OpenAI embeddings
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- CREATE INDEX for fast vector operations (Cosine Distance)
CREATE INDEX ON ai_embeddings USING hnsw (embedding vector_cosine_ops);
```

---

## 8. Backend Architecture & API Endpoints

### 8.1 API Implementation Design
* **Framework**: Next.js App Router (using Edge runtime where performance is critical).
* **ORM**: Prisma Client. For custom vector querying, we bypass Prisma and execute raw SQL statements to run cosine similarity queries over the `ai_embeddings` table.
* **Cache**: Upstash Redis for session caching, rate limiting, and BullMQ background queue persistence.

### 8.2 Endpoints List & Contracts

#### 1. `POST /api/chat`
* **Description**: Create a message in a conversation. Responds with streamed Server-Sent Events (SSE).
* **Payload**:
  ```json
  {
    "conversationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "content": "I feel extremely anxious because he hasn't texted me back in 5 hours."
  }
  ```
* **Response Stream**:
  ```
  data: {"token": "I"}
  data: {"token": " hear"}
  data: {"token": " that"}
  data: [DONE]
  ```

#### 2. `POST /api/journal`
* **Description**: Submit a daily journal entry.
* **Payload**:
  ```json
  {
    "moodScore": 4,
    "energyScore": 5,
    "content": "Ruminated a lot today about my ex. Tried to distract myself but it didn't work.",
    "wins": "Finished my work report.",
    "lessons": "I need to stay off social media tracking sites.",
    "tags": ["attachment", "loneliness"]
  }
  ```
* **Response (201 Created)**:
  ```json
  {
    "id": "7ca95f24-5717-4562-b3fc-2c963f66df12",
    "status": "success"
  }
  ```

#### 3. `GET /api/dashboard/stats`
* **Description**: Return mood aggregates, trigger occurrences, and goal progress.
* **Response (200 OK)**:
  ```json
  {
    "moodTrend": [
      { "date": "2026-07-01", "averageMood": 5.2 },
      { "date": "2026-07-02", "averageMood": 6.1 }
    ],
    "topTriggers": [
      { "triggerName": "Late replies", "frequency": 14 }
    ],
    "goalCompletionRate": 0.65
  }
  ```

#### 4. `POST /api/emergency-pause`
* **Description**: Track activation of the emergency pause module.
* **Payload**:
  ```json
  {
    "action": "ACTIVATE" | "DEACTIVATE",
    "preTriggerMood": 3,
    "postTriggerMood": 6
  }
  ```

---

## 9. Frontend Architecture & Component System

### 9.1 Technical Stack
* **Build System**: Next.js (TypeScript) + Turbopack.
* **Styling**: Tailwind CSS configured with a calm color palette.
* **UI Components**: Shadcn UI (accessible primitives built on top of Radix UI).
* **State Management**:
  * **Server Cache**: TanStack Query (React Query) for data fetching, caching, and auto-mutations.
  * **Global UI State**: Zustand for simple client-side states (e.g., active timer states, theme toggles, chat window expand/collapse).
* **Animations**: Framer Motion for micro-interactions (e.g., soft pulsing rings in Pause Mode, fade-ins for messages).

---

## 10. Security, Privacy, and PII Handling

### 10.1 Security Measures
1. **PII Anonymization**: Before logs are sent to public LLM APIs (OpenAI/Gemini), a sanitization pipeline replaces names, specific phone numbers, and addresses with generic placeholders.
2. **Encryption at Rest & in Transit**: DB storage encrypted via AWS KMS/RDS native AES-256. All network requests forced over HTTPS TLS 1.3.
3. **GDPR Compliance**:
   - Single-button "Delete Account and Data" triggers cascade deletion across PostgreSQL, Redis sessions, and vector databases.
   - Standard PDF export of all logged records.
4. **Rate Limiting**: Configured via Cloudflare WAF alongside a Redis sliding window token bucket rate limiter targeting IP & User ID endpoints.

---

## 11. UX Principles & Design System

### 11.1 Design Philosophy
* **Calming Tone**: Use of deep navy backgrounds, sage green accents, and warm off-white highlights. Avoid high-contrast alarms, flashy pop-ups, or red panic buttons.
* **Non-Addictive Design**: No infinite scroll feeds, no gamification streaks that punish missed days, and no leaderboard loops.
* **Accessibility**: Fully keyboard navigable, screen-reader optimized, and WCAG AA color contrast ratios.

### 11.2 Key UI Component Specs

#### Color Palette (Tailwind HSL Map)
* **Background**: `hsl(222, 47%, 11%)` (Deep Indigo Night)
* **Secondary BG**: `hsl(217, 32%, 17%)` (Soft Muted Slate)
* **Accent**: `hsl(142, 70%, 45%)` (Sage Balance Green)
* **Muted Primary**: `hsl(215, 20%, 65%)` (Cool Muted Silver)

#### Typography
* **Headers**: *Outfit* (Geometric, soft humanist curves)
* **Body Text**: *Inter* (High legibility, clean sans-serif)

---

## 12. Project Folder Structure

```
ember-app/
├── app/                           # Next.js App Router root
│   ├── layout.tsx                 # Root layout (provides providers & wrappers)
│   ├── page.tsx                   # Landing page
│   ├── dashboard/                 # User Dashboard
│   │   ├── page.tsx
│   │   └── loading.tsx
│   ├── chat/                      # Interactive Companion
│   │   └── page.tsx
│   ├── journal/                   # Daily Logger
│   │   └── page.tsx
│   ├── emergency/                 # Pause Mode View
│   │   └── page.tsx
│   └── api/                       # API Route Handlers
│       ├── chat/route.ts
│       ├── journal/route.ts
│       └── auth/[...nextauth]/route.ts
├── components/                    # Reusable React components
│   ├── ui/                        # Shadcn base components (button, dialog, etc.)
│   ├── chat-bubble.tsx
│   ├── timer.tsx                  # Pause mode countdown component
│   └── mood-chart.tsx
├── hooks/                         # Custom hooks (Zustand, React Query hooks)
├── lib/                           # Core utilities
│   ├── prisma.ts                  # Shared database client
│   ├── vector.ts                  # Custom vector database utilities
│   └── safety.ts                  # Input sanitization and safety filters
├── prisma/                        # Database schemas and migrations
│   └── schema.prisma
├── styles/                        # Global CSS
│   └── globals.css
└── tests/                         # Playwright & Jest test cases
```

---

## 13. Development Roadmap & Sprint Planning

We divide the implementation into four phases over 15 Sprints. Each sprint represents a 2-week development cycle.

### Sprint 1: Setup & Initialization
* **Objective**: Configure basic project dependencies, set up DB migrations, and configure ESLint/TypeScript.
* **Deliverables**: Empty boilerplate running on Localhost, connection check with PostgreSQL database, and CI/CD pipelines verified.
* **Dependencies**: None.

### Sprint 2: Core Authentication
* **Objective**: Add Auth.js support with Google Provider and Database session storage.
* **Deliverables**: Secure login page, user session context hook, and auth guards on API endpoints.
* **Testing**: Integration tests validating unauthorized users are blocked from dashboard paths.

### Sprint 3: Landing Page & Core Layout
* **Objective**: Implement responsive, modern landing page displaying the product value proposition and UX onboarding layout.
* **Deliverables**: Accessible home page, navigation bar, and dark mode baseline configuration.
* **Testing**: Light/Dark mode accessibility contrast checks.

### Sprint 4: Onboarding Form & Profile Engine
* **Objective**: Collect user profile context (attachment style, values, goals onboarding).
* **Deliverables**: Multi-step wizard UI, validation using React Hook Form and Zod, and DB schema updates.
* **Testing**: Form state unit tests.

### Sprint 5: Journal Storage & API
* **Objective**: Implement the backend endpoint and schema for saving daily emotional journals.
* **Deliverables**: `POST /api/journal`, database transactions, validation schema, and schema unit tests.
* **Testing**: Mock database transaction unit tests.

### Sprint 6: Journal Writing Interface
* **Objective**: Build the user interface for entry writing.
* **Deliverables**: Dynamic text fields, emoji selectors, and auto-save indicators in UI.
* **Testing**: Form integration checks.

### Sprint 7: AI Chat Foundation
* **Objective**: Establish the SSE-based streaming route using Next.js route handlers.
* **Deliverables**: Streaming response connection with basic safety filtering.
* **Testing**: SSE stream verification with mock responses.

### Sprint 8: RAG & Vector Engine Integration
* **Objective**: Setup `pgvector` embeddings generator.
* **Deliverables**: Custom SQL scripts for HNSW query executions and background job triggers.
* **Testing**: Cosine similarity query assertions.

### Sprint 9: Safety Filter & Moderation Layer
* **Objective**: Implement trigger checks for self-harm and clinical crises.
* **Deliverables**: Static banner UI component, content safety interceptor middleware.
* **Testing**: Playwright End-to-End safety test suite.

### Sprint 10: Trigger & Emotion Extraction Pipeline
* **Objective**: Configure async classifiers using LLM JSON output parser.
* **Deliverables**: Asynchronous classifier queue processing logs and mapping to database tables.
* **Testing**: Accuracy validations of mock transcripts.

### Sprint 11: Emergency Pause Mode UI & Logic
* **Objective**: Build the 15-minute breathing interface.
* **Deliverables**: Fully animated ring timer, lockout mechanics, and pre/post logs.
* **Testing**: Timer accuracy unit tests.

### Sprint 12: Progress Dashboard Charts
* **Objective**: Build user analytics views using reicharts.
* **Deliverables**: Responsive visual charts displaying mood trends and trigger frequency statistics.
* **Testing**: Component rendering tests.

### Sprint 13: Goal Management & Redirect Engine
* **Objective**: Incorporate life goals into standard AI conversations.
* **Deliverables**: Goal CRUD endpoints, profile sidebar, and system prompt modification algorithms.
* **Testing**: API boundary tests.

### Sprint 14: System Testing & Final Polish
* **Objective**: Complete end-to-end bug sweeps, page speed checks, and security audits.
* **Deliverables**: Lighthouse scores above 90, resolution of high priority bugs, and security validations.
* **Testing**: Full manual walkthrough execution.

### Sprint 15: Launch Preparation
* **Objective**: Production deployment configuration.
* **Deliverables**: Live production app, environment values verification, and database backup routines running successfully.

---

## 14. Testing & Quality Assurance Strategy

* **Unit Testing**: Jest & React Testing Library validating hooks, prompt builders, schema models, and individual UI components.
* **End-to-End (E2E) Testing**: Playwright scripts simulating entire user paths (e.g., triggering Emergency Pause Mode, verifying lockout rules).
* **AI Prompt Validation**: Evaluation suites checking LLM tone alignment, ensuring no diagnostic terms are returned, and checking RAG context retrieval relevance.

---

## 15. Deployment, DevOps & Observability

* **Hosting Platform**: Vercel for the Next.js server and static assets.
* **Database Hosting**: Supabase / AWS RDS running PostgreSQL with high availability.
* **Monitoring & Alerts**: Sentry for frontend and backend exception logging. Axiom or Datadog for runtime structured logging and latency tracking.
* **Backup Policies**: Daily automated database snapshots with point-in-time recovery enabled.

---

## 16. Future Feature Extensions

* **Wearable Sensor Integration**: Automated alerts proposing Emergency Pause Mode when heart rate spikes without physical motion.
* **Trend Forecasting**: Predictive mood modeling predicting potential weekend anxiety spikes based on past trigger patterns.
* **Voice Companion Mode**: Low-latency audio streaming for real-time vocal reassurance.

---

## 17. Non-Functional Requirements (NFRs)

* **Performance**: Under 1.5 seconds Time-to-Interactive (TTI) on mobile devices.
* **Scalability**: Capable of processing 10,000 concurrent streaming LLM connections.
* **Availability**: 99.9% uptime target.
* **Privacy**: HIPAA and GDPR aligned data isolation layers.
