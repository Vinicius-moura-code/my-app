import type { CreateTaskInput, Task, UpdateTaskInput } from '@/types/task';

const tasks: Task[] = [];

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getTasks(): Promise<Task[]> {
  await delay(200);
  return [...tasks];
}

export async function getTaskById(id: string): Promise<Task | null> {
  await delay(100);
  return tasks.find((task) => task.id === id) ?? null;
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  await delay(300);

  const task: Task = {
    id: `task-${Date.now()}`,
    title: input.title,
    description: input.description,
    country: input.country,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.unshift(task);
  return task;
}

export async function updateTask(id: string, input: UpdateTaskInput): Promise<Task> {
  await delay(300);

  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    throw new Error('Task not found.');
  }

  const updatedTask = {
    ...tasks[index],
    ...input,
  };

  tasks[index] = updatedTask;
  return updatedTask;
}

export async function deleteTask(id: string): Promise<void> {
  await delay(200);

  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    throw new Error('Task not found.');
  }

  tasks.splice(index, 1);
}
