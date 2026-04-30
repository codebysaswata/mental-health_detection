# CalmPulse — Digital Mental Health Support for Students

## Project Structure

```
calmpulse/
├── frontend/          # React + Vite frontend
│   ├── App.tsx
│   ├── pages/
│   ├── components/
│   ├── auth/
│   └── hooks/
├── backend/           # Express API server
│   ├── server.ts      # Entry point
│   ├── store.ts       # In-memory data store
│   ├── advice.ts      # Advice engine
│   ├── questions.ts   # Assessment questions
│   ├── middleware.ts  # Auth middleware
│   └── routes/
│       ├── auth.ts
│       ├── user.ts
│       └── assessment.ts
├── shared/
│   └── api.ts         # Shared TypeScript types
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Setup & Running

### 1. Install dependencies
```bash
npm install
```

### 2. Run in development (frontend + backend together)
```bash
npm run dev
```
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api

### 3. Build for production
```bash
npm run build        # builds frontend into dist/spa/
npm start            # serves frontend + API on port 3000
```

## API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/login` | ❌ | Login / register with email |
| POST | `/api/auth/logout` | ✅ | End session |
| GET | `/api/user` | ✅ | Get current user |
| GET | `/api/assessment/questions` | ✅ | Fetch check-in questions |
| POST | `/api/assessment/submit` | ✅ | Submit answers |
| GET | `/api/assessment/latest` | ✅ | Get latest advice |

### Auth
Pass `x-session-id: <sessionId>` header (received from login) on all protected routes.

### Login example
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "student@university.edu", "name": "Alex"}'
```

## Notes
- Data is stored **in-memory** — it resets when the server restarts. Swap `backend/store.ts` for a real DB (SQLite, PostgreSQL, etc.) for persistence.
- No passwords — login is email-only (magic-link style, sans email sending).
