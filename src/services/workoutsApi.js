import { REST_URL, GRAPHQL_URL } from './apiEndpoints.js'

export async function getWorkouts() {
  const response = await fetch(REST_URL)

  if (!response.ok) {
    throw new Error('No fue posible obtener los entrenamientos.')
  }

  return response.json()
}

export async function getWorkoutDetails(id) {
  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      operationName: 'GetWorkout',
      query: `
        query GetWorkout($id: ID!) {
          workout(id: $id) {
            id
            title
            duration
            category
            calories
            exercises {
              name
              repetitions
            }
          }
        }
      `,
      variables: { id },
    }),
  })

  if (!response.ok) {
    throw new Error('No fue posible obtener el entrenamiento.')
  }

  const result = await response.json()

  if (result.errors?.length) {
    throw new Error(result.errors[0].message)
  }

  return result.data.workout
}
