import { create } from 'zustand';

import type { CreateTaskInput, Task } from '@/types/task';

type TaskStore = {
  tasks: Task[];
  addTask: (input: CreateTaskInput) => Task;
  getTaskById: (id: string) => Task | undefined;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
};

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],

  addTask: (input) => {
    const task: Task = {
      id: `task-${Date.now()}`,
      title: input.title,
      description: input.description,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({ tasks: [task, ...state.tasks] }));
    return task;
  },

  getTaskById: (id) => get().tasks.find((task) => task.id === id),

  toggleTask: (id) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    }));
  },

  removeTask: (id) => {
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }));
  },
}));

export const selectTasks = (state: TaskStore) => state.tasks;
