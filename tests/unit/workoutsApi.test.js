import { describe, test, expect } from '@jest/globals'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import {
  REST_URL,
  GRAPHQL_URL,
} from '../../src/services/apiEndpoints.js'
import {
  getWorkouts,
  getWorkoutDetails,
} from '../../src/services/workoutsApi.js'

describe('Servicio REST de entrenamientos', () => {
  test('obtiene exclusivamente los datos generales', async () => {
    const workouts = await getWorkouts()

    expect(workouts).toHaveLength(4)

    for (const workout of workouts) {
      expect(workout).toEqual({
        id: expect.any(String),
        title: expect.any(String),
        duration: expect.any(Number),
        category: expect.any(String),
      })

      expect(workout.duration).toBeGreaterThan(0)
      expect(workout).not.toHaveProperty('exercises')
      expect(workout).not.toHaveProperty('calories')
    }
  })

  test('controla una respuesta HTTP incorrecta', async () => {
    server.use(
      http.get(REST_URL, () =>
        HttpResponse.json(
          { message: 'Servicio no disponible' },
          { status: 503 },
        ),
      ),
    )

    await expect(getWorkouts()).rejects.toThrow(
      'No fue posible obtener los entrenamientos.',
    )
  })

  test('propaga un error de conexión', async () => {
    server.use(
      http.get(REST_URL, () => HttpResponse.error()),
    )

    await expect(getWorkouts()).rejects.toThrow()
  })
})

describe('Servicio GraphQL de entrenamientos', () => {
  test('obtiene ejercicios y calorías de cada entrenamiento', async () => {
    const workouts = await getWorkouts()

    for (const workout of workouts) {
      const detail = await getWorkoutDetails(workout.id)

      expect(detail.id).toBe(workout.id)
      expect(detail.title).toBe(workout.title)
      expect(detail.duration).toBe(workout.duration)
      expect(detail.category).toBe(workout.category)
      expect(detail.calories).toBeGreaterThan(0)
      expect(detail.exercises).toHaveLength(3)

      for (const exercise of detail.exercises) {
        expect(exercise.name).toEqual(expect.any(String))
        expect(exercise.repetitions).toBeGreaterThan(0)
      }
    }
  })

  test('controla un identificador inexistente', async () => {
    await expect(
      getWorkoutDetails('999'),
    ).rejects.toThrow('Entrenamiento no encontrado.')
  })

  test('controla un error HTTP en GraphQL', async () => {
    server.use(
      http.post(GRAPHQL_URL, () =>
        HttpResponse.json(
          { message: 'Error del servidor' },
          { status: 500 },
        ),
      ),
    )

    await expect(
      getWorkoutDetails('1'),
    ).rejects.toThrow(
      'No fue posible obtener el entrenamiento.',
    )
  })
})
