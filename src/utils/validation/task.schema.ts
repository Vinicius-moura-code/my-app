import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, 'Title is required.').max(100, 'Title is too long.'),
  description: z.string().trim().max(500, 'Description is too long.'),
});

export type CreateTaskFormValues = z.infer<typeof createTaskSchema>;

export function toCreateTaskInput(values: CreateTaskFormValues) {
  return {
    title: values.title,
    description: values.description || undefined,
  };
}
