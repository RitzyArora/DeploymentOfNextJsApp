// app/todos/actions.ts
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

// CREATE
export async function createTodo(formData: FormData) {
  'use server';
  const raw = String(formData.get('title') ?? '');
  const title = raw.trim();
  if (!title) return;
  await prisma.todo.create({ data: { title } });
  revalidatePath('/todos');
}

// TOGGLE
export async function toggleTodo(id: string, completed: boolean) {
  'use server';
  await prisma.todo.update({ where: { id }, data: { completed } });
  revalidatePath('/todos');
}

// RENAME
export async function renameTodo(formData: FormData) {
  'use server';
  const id = String(formData.get('id') ?? '');
  const raw = String(formData.get('title') ?? '');
  const title = raw.trim();
  if (!id || !title) return;
  await prisma.todo.update({ where: { id }, data: { title } });
  revalidatePath('/todos');
}

// DELETE
export async function deleteTodo(id: string) {
  'use server';
  await prisma.todo.delete({ where: { id } });
  revalidatePath('/todos');
}
