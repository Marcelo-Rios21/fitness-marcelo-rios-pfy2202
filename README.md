# Fitness

Aplicación web de seguimiento de entrenamientos desarrollada
para la asignatura Desarrollo Frontend II de Duoc UC.

## Autor

Marcelo Rios

## Descripción

Fitness permite consultar entrenamientos disponibles, revisar
sus detalles, registrarlos en un plan personal y realizar el
seguimiento de su cumplimiento.

La aplicación utiliza API REST y GraphQL simuladas mediante
Mock Service Worker (MSW), sin requerir un servidor backend
externo.

## Funcionalidades

- Consulta del catálogo de entrenamientos.
- Visualización de título, categoría y duración.
- Consulta de ejercicios, repeticiones y calorías estimadas.
- Navegación entre catálogo, detalle y plan personal.
- Registro de entrenamientos en el plan.
- Prevención de registros duplicados.
- Marcado de entrenamientos como completados.
- Persistencia del plan mediante localStorage.
- Manejo de estados de carga y errores.
- Interfaz adaptable a dispositivos de diferentes tamaños.

## Tecnologías

| Tecnología | Versión utilizada |
| --- | --- |
| React | 19.3.1 |
| Vite | 8.4.2 |
| JavaScript | ES Modules |
| HTML | HTML5 |
| CSS | CSS3 |
| Mock Service Worker | 2.15.0 |
| Jest | 30.5.2 |
| React Testing Library | 16.3.3 |
| Jest DOM | 6.9.1 |
| User Event | 14.6.15 |
| Cypress | 16.5.1 |
| Oxlint | 1.97.0 |

## Entorno de desarrollo validado

- Windows.
- Visual Studio Code.
- PowerShell.
- Node.js 24.22.1.
- npm 11.19.1.
- Git.

## Instalación

Clonar el repositorio y acceder al directorio del proyecto.

Instalar las dependencias utilizando el archivo package-lock.json:

    npm ci

Instalar y verificar el binario de Cypress:

    npm exec -- cypress install
    npm exec -- cypress verify

El archivo mockServiceWorker.js se encuentra versionado en
el directorio public, por lo que no es necesario generarlo
nuevamente durante la instalación normal.

## Ejecución en desarrollo

    npm run dev

Acceder a la dirección indicada por Vite en la terminal.

Habitualmente:

http://localhost:5173/

## Compilación de producción

    npm run build

Los archivos compilados se generan en el directorio dist.

Para visualizar la compilación:

    npm run preview

## Arquitectura

    fitness/
    ├── public/
    │   └── mockServiceWorker.js
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── WorkoutCard.jsx
    │   │   ├── WorkoutList.jsx
    │   │   ├── WorkoutDetail.jsx
    │   │   └── WorkoutPlan.jsx
    │   ├── hooks/
    │   │   └── useRequest.js
    │   ├── mocks/
    │   │   ├── data/
    │   │   │   └── workouts.js
    │   │   ├── browser.js
    │   │   └── handlers.js
    │   ├── services/
    │   │   ├── apiEndpoints.js
    │   │   ├── workoutsApi.js
    │   │   └── workoutPlan.js
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── tests/
    │   ├── config/
    │   ├── integration/
    │   ├── mocks/
    │   └── unit/
    ├── cypress/
    │   └── e2e/
    │       └── workouts.cy.js
    ├── babel.config.cjs
    ├── jest.config.cjs
    ├── cypress.config.js
    ├── vite.config.js
    ├── .oxlintrc.json
    ├── package.json
    ├── package-lock.json
    └── README.md

La separación entre componentes, servicios y datos simulados
facilita el mantenimiento y las pruebas independientes.

## Integración REST

Endpoint:

    GET /api/workouts

Devuelve el listado general de entrenamientos.

Campos:

- id
- title
- duration
- category

Ejemplo de respuesta:

    [
      {
        "id": "1",
        "title": "Resistencia cardiovascular",
        "duration": 30,
        "category": "Cardio"
      }
    ]

## Integración GraphQL

Endpoint:

    POST /graphql

Operación:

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

Variables de ejemplo:

    {
      "id": "1"
    }

GraphQL permite consultar los datos detallados de un
entrenamiento individual.

## Mock Service Worker

MSW intercepta las solicitudes HTTP realizadas por los
servicios de la aplicación.

Los mismos manejadores son utilizados por:

- La aplicación en el navegador.
- Las pruebas de integración ejecutadas con Jest.
- Las pruebas de los servicios REST y GraphQL.

Las pruebas E2E utilizan la aplicación compilada con MSW
activo en el navegador.

## Persistencia del plan personal

El plan se almacena mediante localStorage utilizando la clave:

    fitness-workout-plan

Cada registro conserva los datos generales del entrenamiento
y su estado de cumplimiento.

No se requiere una base de datos externa.

## Análisis estático

Oxlint permite detectar problemas de calidad en el código.

Ejecutar:

    npm run lint

Validación estricta:

    npm run lint -- --deny-warnings

Resultado validado: 0 errores y 0 advertencias.

## Pruebas unitarias y de integración

Las pruebas utilizan Jest, React Testing Library, Jest DOM,
User Event y MSW.

Ejecutar todas las pruebas:

    npm run test

Modo interactivo:

    npm run test:watch

### Organización de las pruebas

| Archivo | Pruebas | Responsabilidad |
| --- | ---: | --- |
| App.test.jsx | 2 | Integraciones REST y GraphQL |
| App.flows.test.jsx | 11 | Navegación, errores, registro y seguimiento |
| workoutsApi.test.js | 6 | Servicios REST y GraphQL |
| workoutPlan.test.js | 7 | Persistencia y manejo de errores |
| Total | 26 | |

### Escenarios comprobados

- Obtención del catálogo de entrenamientos.
- Obtención de detalles mediante GraphQL.
- Estados de carga.
- Catálogo sin resultados.
- Errores REST y GraphQL.
- Errores de conexión.
- Navegación entre vistas.
- Plan personal vacío.
- Registro de entrenamientos.
- Prevención de duplicados.
- Actualización del estado de cumplimiento.
- Recuperación de datos persistidos.
- Errores de lectura y escritura del almacenamiento.
- Recuperación ante datos almacenados inválidos.

## Cobertura de código

Generar el reporte:

    npm run test:coverage

Resultados validados:

| Métrica | Cobertura | Elementos cubiertos |
| --- | ---: | ---: |
| Statements | 91,11 % | 82/90 |
| Branches | 94,23 % | 49/52 |
| Functions | 91,89 % | 34/37 |
| Lines | 91,11 % | 82/90 |

Resultado de ejecución:

- 4 suites aprobadas.
- 26 pruebas aprobadas.
- 0 pruebas fallidas.

La configuración de Jest exige una cobertura global mínima
del 90 % en sentencias, funciones y líneas.

Todos los archivos JavaScript y JSX del directorio src
son considerados en la medición.

Los reportes se generan en el directorio coverage.

Reporte HTML:

    coverage/index.html

Reporte LCOV:

    coverage/lcov.info

## Pruebas End-to-End

Las pruebas E2E utilizan Cypress y ejecutan los principales
flujos de usuario sobre la aplicación compilada.

### Ejecución

Primero generar la compilación:

    npm run build

En una primera terminal:

    npm run preview:e2e

En una segunda terminal:

    npm run test:e2e

El servidor de pruebas utiliza:

http://127.0.0.1:4173/

### Modo visual

Con el servidor de pruebas activo:

    npm run test:e2e:open

### Casos implementados

| ID | Caso de prueba | Resultado validado |
| --- | --- | --- |
| E2E-01 | Consulta del catálogo REST | Aprobado |
| E2E-02 | Consulta de detalles GraphQL y navegación | Aprobado |
| E2E-03 | Registro y prevención de duplicados | Aprobado |
| E2E-04 | Seguimiento y persistencia al recargar | Aprobado |

Las pruebas se ejecutan de manera independiente y no
requieren que una prueba anterior haya sido aprobada.

Resultado validado:

- 4 pruebas aprobadas.
- 0 pruebas fallidas.
- 0 pruebas pendientes.
- 0 pruebas omitidas.

## Resumen de calidad

| Indicador | Resultado validado |
| --- | --- |
| Pruebas Jest | 26/26 |
| Pruebas Cypress | 4/4 |
| Total de pruebas | 30/30 |
| Cobertura de sentencias | 91,11 % |
| Cobertura de ramas | 94,23 % |
| Cobertura de funciones | 91,89 % |
| Cobertura de líneas | 91,11 % |
| Errores de linting | 0 |
| Advertencias de linting | 0 |
| Compilación de producción | Correcta |

## Auditoría de dependencias

Auditoría completa:

    npm audit

Auditoría de dependencias de producción:

    npm audit --omit=dev

Durante el desarrollo se identificaron 18 vulnerabilidades
moderadas relacionadas con dependencias transitivas del
entorno de pruebas, principalmente glob y minimatch.

La auditoría de producción no reportó vulnerabilidades.

No se aplicaron correcciones forzadas que pudieran alterar
la compatibilidad entre Jest, React Testing Library y MSW.

Las dependencias de desarrollo deben revisarse periódicamente
cuando existan actualizaciones compatibles.

## Consideraciones técnicas

- El código fuente utiliza UTF-8 sin BOM.
- Las dependencias se reproducen mediante package-lock.json.
- Los reportes de cobertura y archivos generados por Cypress
  están excluidos del repositorio mediante .gitignore.
- El código principal y MSW se compilan en archivos separados.
- Vite puede advertir sobre el tamaño del archivo de MSW,
  sin impedir la compilación ni las pruebas.
- La aplicación no requiere credenciales, servicios externos
  ni una base de datos para su ejecución.

## Control de versiones

El desarrollo fue organizado en cinco etapas:

1. Inicialización del proyecto.
2. Desarrollo del frontend e integraciones REST y GraphQL.
3. Pruebas unitarias y cobertura.
4. Pruebas End-to-End con Cypress.
5. Auditoría final, documentación y entrega.

Cada etapa cuenta con validaciones técnicas y un commit
de cierre en la rama main.
