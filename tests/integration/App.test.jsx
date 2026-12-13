import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../../src/App.jsx'

describe('Integración inicial de Fitness', () => {
  test('obtiene y muestra los entrenamientos mediante REST', async () => {
    render(<App />)

    expect(
      await screen.findByRole('heading', {
        name: 'Entrenamientos disponibles',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Resistencia cardiovascular',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Fuerza de tren superior',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Fuerza de tren inferior',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Movilidad y flexibilidad',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(4)

    expect(
      screen.getByText('Duración: 30 minutos'),
    ).toBeInTheDocument()
  })

  test('consulta los detalles mediante GraphQL', async () => {
    const user = userEvent.setup()

    render(<App />)

    const button = await screen.findByRole('button', {
      name: 'Ver detalles de Resistencia cardiovascular',
    })

    await user.click(button)

    expect(
      await screen.findByRole('heading', {
        name: 'Resistencia cardiovascular',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText('250 kcal'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Jumping jacks'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Mountain climbers'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Burpees'),
    ).toBeInTheDocument()

    expect(
      screen.getAllByText('20 repeticiones'),
    ).toHaveLength(2)
  })
})
