import { readTodos } from "@/actions/read-todo";
import TodoList from "./todo-list";

export const dynamic = "force-dynamic";

export default async function Home() {
  const todos = await readTodos();

  return (
    <main
      style={{
        maxWidth: 560,
        margin: "60px auto",
        padding: "0 20px",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          color: "#171717",
          borderRadius: 12,
          padding: "28px 32px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)",
        }}
      >
        <h1 style={{ marginBottom: 4, fontSize: 26 }}>Todo CRUD</h1>
        <p style={{ color: "#666", marginTop: 0, fontSize: 14 }}>
          Next.js Server Actions + Prisma + MongoDB
        </p>
        <TodoList todos={todos} />
      </div>
    </main>
  );
}
