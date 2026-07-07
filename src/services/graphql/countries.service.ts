import { graphqlRequest } from '@/services/graphql/client';
import type { Country } from '@/types/country';

const GET_COUNTRIES = `
  query GetCountries {
    countries {
      code
      name
      capital
      emoji
      continent {
        name
      }
      currencies {
        code
        name
        symbol
      }
    }
  }
`;

type GetCountriesResponse = {
  countries: Country[];
};

export async function getCountries(): Promise<Country[]> {
  const data = await graphqlRequest<GetCountriesResponse>(GET_COUNTRIES);
  return data.countries;
}

export function toTaskCountry(country: Country) {
  return {
    code: country.code,
    name: country.name,
    capital: country.capital ?? undefined,
    emoji: country.emoji,
    continent: country.continent.name,
    currency: country.currencies[0]?.code,
  };
}
