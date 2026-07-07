export const queryKeys = {
  tasks: {
    all: ['tasks'] as const,
    detail: (id: string) => ['tasks', id] as const,
  },
  profile: ['profile'] as const,
  countries: ['countries'] as const,
};
