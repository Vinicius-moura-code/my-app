import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/services/query-keys';
import { getTaskById, getTasks } from '@/services/tasks.service';

export function useGetTasks() {
  return useQuery({
    queryKey: queryKeys.tasks.all,
    queryFn: getTasks,
  });
}

export function useGetTask(id: string) {
  return useQuery({
    queryKey: queryKeys.tasks.detail(id),
    queryFn: () => getTaskById(id),
    enabled: Boolean(id),
  });
}
