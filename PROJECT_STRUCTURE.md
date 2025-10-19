# Cortex Project Structure

## Overview
Cortex uses Next.js App Router with organized folders for frontend pages, backend API routes, and shared utilities.

## Folder Structure

```
cortex/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Landing page (homepage)
│   ├── login/page.tsx            # Login page
│   ├── signup/page.tsx           # Signup page
│   ├── dashboard/                # User dashboard (protected)
│   │   └── page.tsx              # Main dashboard
│   │
│   └── api/                      # Backend API Routes
│       ├── auth/                 # Authentication endpoints
│       │   ├── signup/route.ts   # POST /api/auth/signup
│       │   ├── login/route.ts    # POST /api/auth/login
│       │   └── logout/route.ts   # POST /api/auth/logout
│       │
│       ├── notes/                # Note management
│       │   ├── route.ts          # GET/POST /api/notes
│       │   └── [id]/route.ts     # GET/PUT/DELETE /api/notes/:id
│       │
│       ├── search/               # Semantic search
│       │   └── route.ts          # POST /api/search
│       │
│       └── sources/              # Source tracking
│           └── route.ts          # GET /api/sources
│
├── components/                   # Reusable React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── FaultyTerminal.tsx
│   └── magicui/                  # Magic UI components
│
├── lib/                          # Shared utilities & logic
│   ├── auth/                     # Auth helpers
│   │   ├── session.ts            # Session management
│   │   └── middleware.ts         # Auth middleware
│   │
│   ├── database/                 # Database configuration
│   │   ├── client.ts             # DB connection
│   │   └── schema.ts             # Database schema
│   │
│   ├── validations/              # Input validation schemas
│   │   ├── auth.ts               # Auth validation
│   │   └── notes.ts              # Notes validation
│   │
│   └── utils.ts                  # General utilities
│
└── public/                       # Static assets
    └── images/
```

## Key Concepts

### Frontend (app/)
- **Pages**: All user-facing pages (landing, login, signup, dashboard)
- **Layouts**: Shared layouts for consistent UI
- **Loading/Error States**: Built-in Next.js support

### Backend (app/api/)
- **REST API Routes**: All backend logic in `route.ts` files
- **File-based Routing**: `/api/notes` → `app/api/notes/route.ts`
- **HTTP Methods**: GET, POST, PUT, DELETE in same file

### Shared (lib/)
- **Auth Logic**: Authentication helpers and middleware
- **Database**: Connection pooling and schema definitions
- **Validations**: Zod schemas for type-safe validation
- **Utils**: Shared utility functions

## API Conventions

### Authentication
```
POST /api/auth/signup   - Create new user
POST /api/auth/login    - Login user
POST /api/auth/logout   - Logout user
GET  /api/auth/me       - Get current user
```

### Notes
```
GET    /api/notes       - List all notes
POST   /api/notes       - Create new note
GET    /api/notes/:id   - Get note by ID
PUT    /api/notes/:id   - Update note
DELETE /api/notes/:id   - Delete note
```

### Search
```
POST /api/search        - Semantic search across notes
```

### Sources
```
GET /api/sources        - Get all sources for notes
```

## Next Steps
1. ✅ Folder structure created
2. ⏳ Choose authentication provider (Clerk/NextAuth/Supabase/Custom)
3. ⏳ Implement auth endpoints
4. ⏳ Build dashboard
5. ⏳ Setup database
6. ⏳ Connect everything

## Tech Stack
- **Framework**: Next.js 15.5.6 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Auth**: TBD (Clerk/NextAuth/Supabase/Custom)
- **Database**: TBD (PostgreSQL/MongoDB/Supabase)
