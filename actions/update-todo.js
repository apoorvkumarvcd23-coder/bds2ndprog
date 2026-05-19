"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function updateTodo(id, completed) {
  try {
    const updatedTodo = await prisma.todo.update({
      where: { id },
      data: { completed: !completed },
    });
    revalidatePath("/");
    return updatedTodo;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to update todo");
  }
}
