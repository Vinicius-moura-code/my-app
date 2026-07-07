import { useQuery } from '@tanstack/react-query';

import { getProfile } from '@/services/profile.service';
import { queryKeys } from '@/services/query-keys';

export function useGetProfile() {
  return useQuery({
    queryKey: queryKeys.profile,
    queryFn: getProfile,
  });
}
