# PetConnect 🐾

**PetConnect** is a modern social platform designed for pet owners to connect, share experiences, and seek advice about their pets. It includes:

- A community-driven Q&A system
- A dedicated AI Chat page powered by a ChatGPT-like interface
- Social features like likes, comments, and user profiles

Built with a full-stack TypeScript architecture and custom authentication, it delivers a seamless experience for pet lovers to engage and access intelligent pet care assistance.

---

## 🌐 Tech Stack Overview

### Frontend
- **React 18 + TypeScript** (via Vite)
- **shadcn/ui** + **Radix UI**
- **Tailwind CSS** for styling
- **Wouter** for routing
- **TanStack Query** for data fetching
- **React Hook Form + Zod** for form validation
- **date-fns** for time formatting

### Backend
- **Express.js** with TypeScript (ESM format)
- **Layered architecture** (routes, logic, storage separation)
- **In-memory storage abstraction** (easy to migrate to real DB)
- **Zod validation** for type-safe requests
- **Custom middleware logging**

### Database
- **PostgreSQL** with **Drizzle ORM**
- Hosted on **Neon** (serverless PostgreSQL)
- Core tables:
  - `Users`: With avatars, badges
  - `Posts`: Categorized community posts
  - `Comments`: With likes
  - `ChatMessages`: For AI interaction history

Schema highlights:
- UUIDs using `gen_random_uuid()`
- Foreign keys + timestamps
- Read-optimized design

### Authentication
- **Email/password auth** (custom)
- Sessions stored in PostgreSQL via `connect-pg-simple`
- Demo credentials: `sarah@example.com / password123`
- Conditional UI based on login status

---

## 🔌 API Endpoints

### Auth APIs
- `POST /api/auth/login` – Log in
- `POST /api/auth/signup` – Register new user
- `POST /api/auth/logout` – Log out
- `GET /api/auth/user` – Get current user

### Forum APIs
- `GET /api/posts` – Get all posts
- `GET /api/posts/category/:category` – Filter by category
- `POST /api/posts` – Create a post (auth required)
- `POST /api/posts/:id/like` – Like a post

### AI Chat APIs
- `GET /api/chat/:userId` – Fetch chat history
- `POST /api/chat` – Send message and receive response (auth required)

---

## 💻 Local Development

### Prerequisites
- Node.js 20+
- PostgreSQL 14/15/16
- `.env` file configured for DB and session secrets

### Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Visit your app
http://localhost:5000
