"use client";

import { useState, useTransition } from "react";
import { createTodo } from "@/actions/create-todo";
import { updateTodo } from "@/actions/update-todo";
import { deleteTodo } from "@/actions/delete-todo";

export default function TodoList({ todos }) {
  const [title, setTitle] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleAdd(e) {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    setTitle("");
    startTransition(() => createTodo(value));
  }

  function handleToggle(todo) {
    startTransition(() => updateTodo(todo.id, todo.completed));
  }

  function handleDelete(id) {
    startTransition(() => deleteTodo(id));
  }

  return (
    <div>
      <form onSubmit={handleAdd} style={{ display: "flex", gap: 8, margin: "20px 0" }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          style={{
            flex: 1,
            padding: "10px 12px",
            fontSize: 16,
            color: "#171717",
            background: "#ffffff",
            border: "1px solid #ccc",
            borderRadius: 6,
            outline: "none",
          }}
        />
        <button
          type="submit"
          disabled={isPending}
          style={{
            padding: "10px 18px",
            fontSize: 16,
            color: "#ffffff",
            background: isPending ? "#7aa7ff" : "#2563eb",
            border: "none",
            borderRadius: 6,
            cursor: isPending ? "default" : "pointer",
          }}
        >
          Add
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.length === 0 && (
          <li style={{ color: "#999", padding: "10px 0" }}>No todos yet.</li>
        )}
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(todo)}
              style={{ width: 18, height: 18, cursor: "pointer" }}
            />
            <span
              style={{
                flex: 1,
                fontSize: 16,
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "#999" : "#171717",
              }}
            >
              {todo.title}
            </span>
            <button
              onClick={() => handleDelete(todo.id)}
              disabled={isPending}
              style={{
                padding: "6px 14px",
                fontSize: 14,
                color: "#ffffff",
                background: "#dc2626",
                border: "none",
                borderRadius: 6,
                cursor: isPending ? "default" : "pointer",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
