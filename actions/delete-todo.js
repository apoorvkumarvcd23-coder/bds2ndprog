"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function deleteTodo(id) {
  try {
    await prisma.todo.delete({
      where: { id },
    });
    revalidatePath("/");
  } catch (error) {
    console.error(error);
    throw new Error("Failed to delete todo");
  }
}
