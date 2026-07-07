import type { TaskCountry } from '@/types/country';

export type { TaskCountry };

export type Task = {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  country?: TaskCountry;
};

export type CreateTaskInput = {
  title: string;
  description?: string;
  country: TaskCountry;
};

export type UpdateTaskInput = {
  title?: string;
  description?: string;
  completed?: boolean;
  country?: TaskCountry;
};
