export const GRAPHQL_ENDPOINT = 'https://countries.trevorblades.com/graphql';

type GraphQLResponse<T> = {
  data?: T;
  errors?: { message: string }[];
};

export async function graphqlRequest<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error('Failed to reach GraphQL API.');
  }

  const result = (await response.json()) as GraphQLResponse<T>;

  if (result.errors?.length) {
    throw new Error(result.errors[0]?.message ?? 'GraphQL request failed.');
  }

  if (!result.data) {
    throw new Error('GraphQL response did not include data.');
  }

  return result.data;
}
