"use server";

import { getDb } from "@/db";
import { todos } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getCloudflareContext } from "@opennextjs/cloudflare";

async function getDatabase() {
  const { env } = await getCloudflareContext();
  return getDb(env.DB);
}

export async function getTodos() {
  const db = await getDatabase();
  return await db.select().from(todos).orderBy(todos.createdAt);
}

export async function addTodo(formData: FormData) {
  const title = formData.get("title") as string;
  if (!title || title.trim() === "") return;

  const db = await getDatabase();
  await db.insert(todos).values({ title: title.trim() });
  revalidatePath("/");
}

export async function toggleTodo(id: number) {
  const db = await getDatabase();
  const [todo] = await db.select().from(todos).where(eq(todos.id, id));
  if (!todo) return;

  await db
    .update(todos)
    .set({ completed: !todo.completed })
    .where(eq(todos.id, id));
  revalidatePath("/");
}

export async function deleteTodo(id: number) {
  const db = await getDatabase();
  await db.delete(todos).where(eq(todos.id, id));
  revalidatePath("/");
}

export async function updateTodo(id: number, title: string) {
  if (!title || title.trim() === "") return;

  const db = await getDatabase();
  await db.update(todos).set({ title: title.trim() }).where(eq(todos.id, id));
  revalidatePath("/");
}
