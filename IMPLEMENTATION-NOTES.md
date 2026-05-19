# Program 2(a) — Implementation Notes

NoSQL CRUD with MongoDB Atlas, Prisma ORM, and Next.js Server Actions.

## Steps 1 & 2 — Atlas (manual, no code)
Created MongoDB Atlas account, free cluster (`Cluster0`), database user, and
whitelisted IP under Network Access. Copied the connection string.

## Step 3 — Next.js project + Prisma
```powershell
node --version                                  # v24 (bun not installed -> used npm/npx)
npx create-next-app@latest . --js --app --no-tailwind --no-eslint `
    --no-src-dir --no-turbopack --import-alias "@/*" --use-npm --yes
npm install prisma @prisma/client
```
`.env`:
```
DATABASE_URL="mongodb+srv://<user>:<pass>@cluster0.vka1fvg.mongodb.net/bdsprog?retryWrites=true&w=majority&appName=Cluster0"
```

## Step 4 — Schema
- `prisma/schema.prisma` — provider `mongodb`, `url = env("DATABASE_URL")`,
  `Todo` model: `id @db.ObjectId @map("_id")`, `title`, `completed`.
- `lib/db.js` — exports a `PrismaClient` instance.
```powershell
npm install prisma@6 @prisma/client@6     # pinned v6 (v7 breaks the lab schema syntax)
npx prisma generate
npx prisma db push                        # creates `Todo` collection in Atlas
```

## Steps 5-8 — CRUD Server Actions
Each file is `"use server"` and imports `prisma` from `@/lib/db`:
| File | Prisma call |
|---|---|
| actions/create-todo.js | `prisma.todo.create()` |
| actions/read-todo.js   | `prisma.todo.findMany()` |
| actions/update-todo.js | `prisma.todo.update()` (toggles completed) |
| actions/delete-todo.js | `prisma.todo.delete()` |

UI: `app/page.js` (server component, reads todos) + `app/todo-list.js`
(client component: add form, toggle checkbox, delete button).

## Run / view data
```powershell
npm run dev          # app:    http://localhost:3000
npx prisma studio    # data:   http://localhost:5555
```
Atlas UI: cloud.mongodb.com -> Cluster0 -> Browse Collections -> bdsprog -> Todo

## Deviations from the lab sheet
1. bun -> npm/npx (bun not installed; `bunx X` == `npx X`).
2. Prisma 7 -> pinned Prisma 6. Prisma 7 removed `url = env()` from schema
   files (needs prisma.config.ts + driver adapter), which breaks the lab's
   code. v6 keeps the textbook code valid.
3. Lab sheet inconsistency: `.env` says `DATABASE_URL` but schema says
   `MONGODB_URI`. Standardized on `DATABASE_URL` (Prisma default).
4. Added DB name to URI (Prisma+Mongo requires one) and `revalidatePath("/")`
   so the list refreshes after each mutation.
