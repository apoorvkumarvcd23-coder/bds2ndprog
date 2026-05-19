# BDS Program 2(a) — NoSQL CRUD (MongoDB + Prisma + Next.js)

Big Data Systems Lab (CD362IA) — Exercises on NoSQL database, simple CRUD
operations. A todo app using **MongoDB Atlas**, **Prisma ORM**, and
**Next.js Server Actions**.

## Tech stack
- Next.js (App Router, JavaScript)
- Prisma ORM **v6** (MongoDB connector)
- MongoDB Atlas (cloud, free tier)

## Prerequisites
- Node.js 18+ and npm
- A MongoDB Atlas account with a cluster, a database user, and your IP
  whitelisted under Network Access

## Setup

```bash
# 1. Clone
git clone https://github.com/apoorvkumarvcd23-coder/bds2ndprog.git
cd bds2ndprog

# 2. Install dependencies
npm install

# 3. Create a .env file in the project root (NOT committed for security)
#    Replace <user>, <pass> with your Atlas credentials.
#    The /bds part is the database name (required by Prisma + MongoDB).
```

`.env`:
```
DATABASE_URL="mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/bds?retryWrites=true&w=majority"
```

```bash
# 4. Generate the Prisma client and create the collection in Atlas
npx prisma generate
npx prisma db push

# 5. Run
npm run dev          # app at  http://localhost:3000
npx prisma studio    # data at http://localhost:5555 (optional table view)
```

## Project structure

```
prisma/schema.prisma     Todo model (id, title, completed), MongoDB datasource
lib/db.js                PrismaClient singleton
actions/create-todo.js   "use server"  -> prisma.todo.create()
actions/read-todo.js     "use server"  -> prisma.todo.findMany()
actions/update-todo.js   "use server"  -> prisma.todo.update()  (toggle completed)
actions/delete-todo.js   "use server"  -> prisma.todo.delete()
app/page.js              Server component, reads todos
app/todo-list.js         Client component: add / toggle / delete UI
```

## CRUD mapping

| Operation | Server Action | Prisma call |
|-----------|---------------|-------------|
| Create | `createTodo(title)` | `prisma.todo.create()` |
| Read   | `readTodos()` | `prisma.todo.findMany()` |
| Update | `updateTodo(id, completed)` | `prisma.todo.update()` |
| Delete | `deleteTodo(id)` | `prisma.todo.delete()` |

## Viewing the data in MongoDB
- **Atlas UI:** cloud.mongodb.com → your cluster → *Browse Collections* →
  database → `Todo` collection
- **Prisma Studio:** `npx prisma studio` → http://localhost:5555

## Notes
- Prisma is pinned to **v6**. Prisma v7 removed `url = env()` from the schema
  file (it now requires a `prisma.config.ts` + driver adapter), which breaks
  the lab's code style. v6 keeps the standard schema syntax.
- `.env` is git-ignored — every user supplies their own Atlas connection
  string.

See `IMPLEMENTATION-NOTES.md` for the full step-by-step build log.
