const origin = globalThis.location?.origin ?? 'http://localhost'

export const REST_URL = `${origin}/api/workouts`
export const GRAPHQL_URL = `${origin}/graphql`
