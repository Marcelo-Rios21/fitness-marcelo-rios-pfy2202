import { describe, test, expect, jest } from '@jest/globals'
import {
  PLAN_KEY,
  loadPlan,
  savePlan,
} from '../../src/services/workoutPlan.js'

const samplePlan = [
  {
    id: '1',
    title: 'Resistencia cardiovascular',
    category: 'Cardio',
    duration: 30,
    completed: false,
  },
]

describe('Persistencia del plan de entrenamiento', () => {
  test('devuelve un plan vacío cuando no existen registros', () => {
    expect(loadPlan()).toEqual([])
  })

  test('guarda y recupera el plan correctamente', () => {
    savePlan(samplePlan)

    expect(
      JSON.parse(localStorage.getItem(PLAN_KEY)),
    ).toEqual(samplePlan)

    expect(loadPlan()).toEqual(samplePlan)
  })

  test('conserva el estado de entrenamiento completado', () => {
    const completedPlan = [
      { ...samplePlan[0], completed: true },
    ]

    savePlan(completedPlan)

    expect(loadPlan()).toEqual(completedPlan)
  })

  test('devuelve un plan vacío ante JSON inválido', () => {
    localStorage.setItem(PLAN_KEY, '{invalid-json')

    expect(loadPlan()).toEqual([])
  })

  test('rechaza datos almacenados que no son una lista', () => {
    localStorage.setItem(
      PLAN_KEY,
      JSON.stringify({ invalid: true }),
    )

    expect(loadPlan()).toEqual([])
  })

  test('controla errores de lectura del almacenamiento', () => {
    const storageSpy = jest
      .spyOn(Storage.prototype, 'getItem')
      .mockImplementation(() => {
        throw new Error('Almacenamiento no disponible')
      })

    try {
      expect(loadPlan()).toEqual([])
    } finally {
      storageSpy.mockRestore()
    }
  })

  test('propaga errores de escritura del almacenamiento', () => {
    const storageSpy = jest
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('Almacenamiento lleno')
      })

    try {
      expect(
        () => savePlan(samplePlan),
      ).toThrow('Almacenamiento lleno')
    } finally {
      storageSpy.mockRestore()
    }
  })
})
