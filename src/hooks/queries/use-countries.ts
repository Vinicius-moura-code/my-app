import { useQuery } from '@tanstack/react-query';

import { getCountries } from '@/services/graphql/countries.service';
import { queryKeys } from '@/services/query-keys';

export function useGetCountries() {
  return useQuery({
    queryKey: queryKeys.countries,
    queryFn: getCountries,
  });
}
