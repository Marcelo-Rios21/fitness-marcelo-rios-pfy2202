function openWorkout(title) {
  cy.contains('article', title).within(() => {
    cy.contains('button', 'Ver detalles').click()
  })

  cy.contains('h1', title).should('be.visible')
}

function addWorkoutToPlan(title) {
  openWorkout(title)

  cy.contains('button', 'Agregar a mi plan')
    .should('be.enabled')
    .click()

  cy.contains('button', 'Agregado a mi plan')
    .should('be.disabled')
}

function openPlan() {
  cy.contains('button', /^Mi plan$/).click()

  cy.contains('h1', 'Mi plan de entrenamiento')
    .should('be.visible')
}

describe('Fitness - Flujos principales de usuario', () => {
  beforeEach(() => {
    cy.visit('/')

    cy.contains('h1', 'Entrenamientos disponibles')
      .should('be.visible')
  })

  it('E2E-01: consulta el catálogo de entrenamientos mediante REST', () => {
    const workouts = [
      {
        title: 'Resistencia cardiovascular',
        category: 'Cardio',
        duration: 30,
      },
      {
        title: 'Fuerza de tren superior',
        category: 'Fuerza',
        duration: 45,
      },
      {
        title: 'Fuerza de tren inferior',
        category: 'Fuerza',
        duration: 40,
      },
      {
        title: 'Movilidad y flexibilidad',
        category: 'Flexibilidad',
        duration: 20,
      },
    ]

    cy.get('article').should('have.length', 4)

    for (const workout of workouts) {
      cy.contains('article', workout.title).within(() => {
        cy.contains('h2', workout.title)
          .should('be.visible')

        cy.contains(workout.category)
          .should('be.visible')

        cy.contains(
          `Duración: ${workout.duration} minutos`,
        ).should('be.visible')

        cy.contains('button', 'Ver detalles')
          .should('be.enabled')
      })
    }
  })

  it('E2E-02: consulta detalles mediante GraphQL y vuelve al catálogo', () => {
    openWorkout('Resistencia cardiovascular')

    cy.contains('30 min').should('be.visible')
    cy.contains('250 kcal').should('be.visible')

    cy.contains('h2', 'Ejercicios')
      .should('be.visible')

    cy.contains('li', 'Jumping jacks').within(() => {
      cy.contains('20 repeticiones').should('be.visible')
    })

    cy.contains('li', 'Mountain climbers').within(() => {
      cy.contains('20 repeticiones').should('be.visible')
    })

    cy.contains('li', 'Burpees').within(() => {
      cy.contains('10 repeticiones').should('be.visible')
    })

    cy.contains('button', 'Volver a entrenamientos')
      .click()

    cy.contains('h1', 'Entrenamientos disponibles')
      .should('be.visible')

    openWorkout('Fuerza de tren superior')

    cy.contains('280 kcal').should('be.visible')

    cy.contains('li', 'Flexiones de brazos').within(() => {
      cy.contains('12 repeticiones').should('be.visible')
    })

    cy.contains('Jumping jacks').should('not.exist')
  })

  it('E2E-03: registra un entrenamiento y evita registros duplicados', () => {
    addWorkoutToPlan('Fuerza de tren superior')

    cy.contains('button', 'Volver a entrenamientos')
      .click()

    openWorkout('Fuerza de tren superior')

    cy.contains('button', 'Agregado a mi plan')
      .should('be.disabled')

    openPlan()

    cy.get('article').should('have.length', 1)

    cy.contains('article', 'Fuerza de tren superior')
      .within(() => {
        cy.contains('Pendiente').should('be.visible')

        cy.contains('Duración: 45 minutos')
          .should('be.visible')

        cy.contains('button', 'Marcar como completado')
          .should('be.enabled')
      })

    cy.contains('Completados: 0 de 1')
      .should('be.visible')
  })

  it('E2E-04: completa un entrenamiento y conserva su estado al recargar', () => {
    addWorkoutToPlan('Fuerza de tren inferior')

    cy.contains('button', 'Volver a entrenamientos')
      .click()

    addWorkoutToPlan('Movilidad y flexibilidad')

    openPlan()

    cy.get('article').should('have.length', 2)

    cy.contains('article', 'Fuerza de tren inferior')
      .within(() => {
        cy.contains('button', 'Marcar como completado')
          .click()

        cy.contains('p', /^Completado$/)
          .should('be.visible')

        cy.contains('button', 'Entrenamiento completado')
          .should('be.disabled')
      })

    cy.contains('article', 'Movilidad y flexibilidad')
      .within(() => {
        cy.contains('p', /^Pendiente$/)
          .should('be.visible')
      })

    cy.contains('Completados: 1 de 2')
      .should('be.visible')

    cy.reload()

    cy.contains('h1', 'Entrenamientos disponibles')
      .should('be.visible')

    openPlan()

    cy.get('article').should('have.length', 2)

    cy.contains('article', 'Fuerza de tren inferior')
      .within(() => {
        cy.contains('p', /^Completado$/)
          .should('be.visible')

        cy.contains('button', 'Entrenamiento completado')
          .should('be.disabled')
      })

    cy.contains('article', 'Movilidad y flexibilidad')
      .within(() => {
        cy.contains('p', /^Pendiente$/)
          .should('be.visible')
      })

    cy.contains('Completados: 1 de 2')
      .should('be.visible')
  })
})
