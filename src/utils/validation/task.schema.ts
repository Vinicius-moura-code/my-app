import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, 'Title is required.').max(100, 'Title is too long.'),
  description: z.string().trim().max(500, 'Description is too long.'),
  countryCode: z.string().min(2, 'Select a country.'),
});

export type CreateTaskFormValues = z.infer<typeof createTaskSchema>;

export function toCreateTaskInput(
  values: CreateTaskFormValues,
  country: {
    code: string;
    name: string;
    capital?: string;
    emoji?: string;
    continent?: string;
    currency?: string;
  },
) {
  return {
    title: values.title,
    description: values.description || undefined,
    country,
  };
}
