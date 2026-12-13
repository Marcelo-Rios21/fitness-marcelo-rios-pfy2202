import { graphql, http, HttpResponse } from 'msw'
import { REST_URL, GRAPHQL_URL } from '../services/apiEndpoints.js'
import { workouts } from './data/workouts.js'

const fitnessGraphQL = graphql.link(GRAPHQL_URL)

export const handlers = [
  http.get(REST_URL, () => {
    const summaries = workouts.map(
      ({ id, title, duration, category }) => ({
        id,
        title,
        duration,
        category,
      }),
    )

    return HttpResponse.json(summaries)
  }),

  fitnessGraphQL.query('GetWorkout', ({ variables }) => {
    const workout = workouts.find(
      (item) => item.id === variables.id,
    )

    if (!workout) {
      return HttpResponse.json({
        data: { workout: null },
        errors: [
          { message: 'Entrenamiento no encontrado.' },
        ],
      })
    }

    return HttpResponse.json({
      data: { workout },
    })
  }),
]
