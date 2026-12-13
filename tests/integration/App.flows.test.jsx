import { describe, test, expect, jest } from '@jest/globals'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { delay, graphql, http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { REST_URL, GRAPHQL_URL } from '../../src/services/apiEndpoints.js'
import { PLAN_KEY } from '../../src/services/workoutPlan.js'
import { workouts } from '../../src/mocks/data/workouts.js'
import App from '../../src/App.jsx'

const fitnessGraphQL = graphql.link(GRAPHQL_URL)

async function openWorkout(user, title) {
  await user.click(
    await screen.findByRole('button', {
      name: `Ver detalles de ${title}`,
    }),
  )

  await screen.findByRole('heading', { name: title })
}

describe('Estados y navegación de Fitness', () => {
  test('muestra el estado de carga del catálogo', async () => {
    server.use(
      http.get(REST_URL, async () => {
        await delay(250)

        return HttpResponse.json([
          {
            id: '1',
            title: 'Resistencia cardiovascular',
            duration: 30,
            category: 'Cardio',
          },
        ])
      }),
    )

    render(<App />)

    expect(screen.getByRole('status')).toHaveTextContent(
      'Cargando entrenamientos...',
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Resistencia cardiovascular',
      }),
    ).toBeInTheDocument()
  })

  test('muestra un mensaje cuando el catálogo está vacío', async () => {
    server.use(
      http.get(REST_URL, () => HttpResponse.json([])),
    )

    render(<App />)

    expect(
      await screen.findByText(
        'No hay entrenamientos disponibles.',
      ),
    ).toBeInTheDocument()

    expect(screen.queryAllByRole('article')).toHaveLength(0)
  })

  test('informa cuando falla la solicitud REST', async () => {
    server.use(
      http.get(REST_URL, () =>
        HttpResponse.json(
          { message: 'Error del servidor' },
          { status: 500 },
        ),
      ),
    )

    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No fue posible obtener los entrenamientos.',
    )
  })

  test('muestra el estado de carga del detalle', async () => {
    server.use(
      fitnessGraphQL.query('GetWorkout', async () => {
        await delay(250)

        return HttpResponse.json({
          data: { workout: workouts[0] },
        })
      }),
    )

    const user = userEvent.setup()

    render(<App />)

    await user.click(
      await screen.findByRole('button', {
        name: 'Ver detalles de Resistencia cardiovascular',
      }),
    )

    expect(screen.getByRole('status')).toHaveTextContent(
      'Cargando detalles...',
    )

    expect(
      await screen.findByText('250 kcal'),
    ).toBeInTheDocument()
  })

  test('informa los errores devueltos por GraphQL', async () => {
    server.use(
      fitnessGraphQL.query('GetWorkout', () =>
        HttpResponse.json({
          data: { workout: null },
          errors: [
            { message: 'Detalle no disponible.' },
          ],
        }),
      ),
    )

    const user = userEvent.setup()

    render(<App />)

    await user.click(
      await screen.findByRole('button', {
        name: 'Ver detalles de Resistencia cardiovascular',
      }),
    )

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Detalle no disponible.',
    )
  })

  test('regresa al catálogo y consulta otro entrenamiento', async () => {
    const user = userEvent.setup()

    render(<App />)

    await openWorkout(user, 'Resistencia cardiovascular')

    expect(screen.getByText('250 kcal')).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', {
        name: 'Volver a entrenamientos',
      }),
    )

    await openWorkout(user, 'Fuerza de tren superior')

    expect(screen.getByText('280 kcal')).toBeInTheDocument()

    expect(
      screen.getByText('Flexiones de brazos'),
    ).toBeInTheDocument()

    expect(
      screen.queryByText('Jumping jacks'),
    ).not.toBeInTheDocument()
  })

  test('muestra el plan personal vacío', async () => {
    const user = userEvent.setup()

    render(<App />)

    await screen.findByRole('heading', {
      name: 'Entrenamientos disponibles',
    })

    await user.click(
      screen.getByRole('button', { name: 'Mi plan' }),
    )

    expect(
      screen.getByRole('heading', {
        name: 'Mi plan de entrenamiento',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        'Todavía no has registrado entrenamientos.',
      ),
    ).toBeInTheDocument()
  })
})

describe('Registro y seguimiento de entrenamientos', () => {
  test('registra un entrenamiento e impide agregarlo nuevamente', async () => {
    const user = userEvent.setup()

    render(<App />)

    await openWorkout(user, 'Resistencia cardiovascular')

    await user.click(
      screen.getByRole('button', {
        name: 'Agregar a mi plan',
      }),
    )

    expect(
      screen.getByRole('button', {
        name: 'Agregado a mi plan',
      }),
    ).toBeDisabled()

    await user.click(
      screen.getByRole('button', {
        name: 'Volver a entrenamientos',
      }),
    )

    await openWorkout(user, 'Resistencia cardiovascular')

    expect(
      screen.getByRole('button', {
        name: 'Agregado a mi plan',
      }),
    ).toBeDisabled()

    await user.click(
      screen.getByRole('button', { name: 'Mi plan' }),
    )

    expect(screen.getAllByRole('article')).toHaveLength(1)

    expect(
      screen.getByRole('heading', {
        name: 'Resistencia cardiovascular',
      }),
    ).toBeInTheDocument()

    expect(screen.getByText('Pendiente')).toBeInTheDocument()

    const stored = JSON.parse(localStorage.getItem(PLAN_KEY))

    expect(stored).toHaveLength(1)
    expect(stored[0].completed).toBe(false)
  })

  test('completa un entrenamiento sin modificar los demás', async () => {
    const user = userEvent.setup()

    localStorage.setItem(
      PLAN_KEY,
      JSON.stringify([
        {
          id: '1',
          title: 'Resistencia cardiovascular',
          category: 'Cardio',
          duration: 30,
          completed: false,
        },
        {
          id: '2',
          title: 'Fuerza de tren superior',
          category: 'Fuerza',
          duration: 45,
          completed: false,
        },
      ]),
    )

    render(<App />)

    await screen.findByRole('heading', {
      name: 'Entrenamientos disponibles',
    })

    await user.click(
      screen.getByRole('button', { name: 'Mi plan' }),
    )

    const firstCard = screen
      .getByRole('heading', {
        name: 'Resistencia cardiovascular',
      })
      .closest('article')

    const secondCard = screen
      .getByRole('heading', {
        name: 'Fuerza de tren superior',
      })
      .closest('article')

    await user.click(
      within(firstCard).getByRole('button', {
        name: 'Marcar como completado',
      }),
    )

    expect(
      within(firstCard).getByText('Completado'),
    ).toBeInTheDocument()

    expect(
      within(firstCard).getByRole('button', {
        name: 'Entrenamiento completado',
      }),
    ).toBeDisabled()

    expect(
      within(secondCard).getByText('Pendiente'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Completados: 1 de 2'),
    ).toBeInTheDocument()

    const stored = JSON.parse(localStorage.getItem(PLAN_KEY))

    expect(stored[0].completed).toBe(true)
    expect(stored[1].completed).toBe(false)
  })

  test('recupera el estado del plan al volver a iniciar la aplicación', async () => {
    const user = userEvent.setup()

    const { unmount } = render(<App />)

    await openWorkout(user, 'Resistencia cardiovascular')

    await user.click(
      screen.getByRole('button', {
        name: 'Agregar a mi plan',
      }),
    )

    await user.click(
      screen.getByRole('button', { name: 'Mi plan' }),
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Marcar como completado',
      }),
    )

    unmount()

    render(<App />)

    await screen.findByRole('heading', {
      name: 'Entrenamientos disponibles',
    })

    await user.click(
      screen.getByRole('button', { name: 'Mi plan' }),
    )

    expect(screen.getByText('Completado')).toBeInTheDocument()

    expect(
      screen.getByText('Completados: 1 de 1'),
    ).toBeInTheDocument()
  })

  test('informa si el navegador no permite guardar el plan', async () => {
    const user = userEvent.setup()

    render(<App />)

    await openWorkout(user, 'Resistencia cardiovascular')

    const storageSpy = jest
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('Almacenamiento no disponible')
      })

    try {
      await user.click(
        screen.getByRole('button', {
          name: 'Agregar a mi plan',
        }),
      )

      expect(screen.getByRole('alert')).toHaveTextContent(
        'No fue posible guardar el plan en el navegador.',
      )
    } finally {
      storageSpy.mockRestore()
    }
  })
})
