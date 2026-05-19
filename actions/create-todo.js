"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createTodo(title) {
  try {
    const todo = await prisma.todo.create({
      data: {
        title,
      },
    });
    revalidatePath("/");
    return todo;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to create todo");
  }
}
