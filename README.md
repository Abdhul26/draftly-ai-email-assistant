# Draftly 🚀

AI-Powered Email Draft Assistant

Draftly is a backend application that automatically fetches unread Gmail emails, generates AI-powered draft replies using Ollama (Llama 3.2), stores drafts in PostgreSQL, and allows users to approve, reject, or send replies.

---

## Features

### Authentication

- Google OAuth Login
- Gmail Access Token Storage
- User Management

### Gmail Integration

- Fetch Gmail Messages
- Fetch Single Email Details
- Fetch Unread Emails

### AI Integration

- Generate Email Replies using Ollama
- Custom Prompt Generation
- Professional Reply Formatting

### Draft Management

- Save Drafts to Database
- View Drafts
- Approve Drafts
- Reject Drafts
- Send Approved Drafts

### Workflow Automation

- Fetch Unread Emails
- Process Batch of Emails
- Generate AI Replies
- Save Drafts Automatically

---

## Architecture

```text
Client
   ↓
Controllers
   ↓
Workflow Service
   ↓
 ┌───────────────────┐
 │ Gmail Service     │
 │ AI Service        │
 │ Draft Service     │
 └───────────────────┘
   ↓
PostgreSQL
```

---

## Project Structure

```text
src/
│
├── controllers/
│   ├── auth.controller.ts
│   ├── gmail.controller.ts
│   ├── draft.controller.ts
│   └── workflow.controller.ts
│
├── services/
│   ├── gmail.service.ts
│   ├── ai.service.ts
│   ├── draft.service.ts
│   └── email-workflow.service.ts
│
├── routes/
│   ├── auth.routes.ts
│   ├── gmail.routes.ts
│   ├── draft.routes.ts
│   └── workflow.routes.ts
│
├── db/
│   └── prisma.ts
│
└── app.ts
```

---

## Tech Stack

### Backend

- Node.js
- Express.js
- TypeScript

### Database

- PostgreSQL
- Prisma ORM

### AI

- Ollama
- Llama 3.2

### Authentication

- Google OAuth 2.0

### APIs

- Gmail API

---

## Database Models

### User

```text
User
 ├─ id
 ├─ email
 ├─ name
 └─ createdAt
```

### Token

```text
Token
 ├─ accessToken
 ├─ refreshToken
 ├─ expiryDate
 └─ userId
```

### Draft

```text
Draft
 ├─ subject
 ├─ body
 ├─ aiResponse
 ├─ status
 ├─ emailFrom
 ├─ emailTo
 ├─ threadId
 └─ userId
```

---

## API Endpoints

### Auth

```http
GET /api/v1/auth/google
GET /api/v1/auth/google/callback
```

### Gmail

```http
GET /api/v1/gmail
GET /api/v1/gmail/:id
```

### AI

```http
POST /api/v1/draft/test-ai
```

### Workflow

```http
POST /api/v1/workflow/process-unread
```

### Drafts

```http
GET /api/v1/draft
POST /api/v1/draft/:id/approve
POST /api/v1/draft/:id/reject
POST /api/v1/draft/:id/send
```

---

## Workflow

```text
Unread Gmail Email
        ↓
Fetch Email Details
        ↓
Normalize Email
        ↓
Generate AI Reply
        ↓
Save Draft
        ↓
Pending Approval
        ↓
Approve / Reject
        ↓
Send Email
```

---

## Current Status

### Completed

- Google OAuth
- Gmail Integration
- Fetch Email List
- Fetch Email Details
- AI Reply Generation
- Draft Persistence
- Approve Draft
- Reject Draft
- Send Draft
- Workflow Service
- Batch Processing

### Planned Improvements

- Duplicate Email Prevention
- Email State Tracking
- BullMQ Queue
- Cron Automation
- Retry Mechanism
- User Dashboard
- Audit Logs

---

## Author

Abdul Ghani

Draftly - AI Email Assistant
