import { getWorkoutDetails } from '../services/workoutsApi.js'
import { useRequest } from '../hooks/useRequest.js'

export default function WorkoutDetail({
  id,
  registered,
  onBack,
  onAdd,
}) {
  const { data, loading, error } = useRequest(
    getWorkoutDetails,
    id,
  )

  return (
    <section aria-label="Detalle del entrenamiento">
      <button
        type="button"
        className="button secondary back-button"
        onClick={onBack}
      >
        Volver a entrenamientos
      </button>

      {loading ? (
        <p role="status">Cargando detalles...</p>
      ) : error ? (
        <p role="alert" className="error">{error}</p>
      ) : (
        <article className="detail-panel">
          <span className="category">{data.category}</span>
          <h1>{data.title}</h1>

          <div className="detail-metrics">
            <div className="metric">
              <span>Duración</span>
              <strong>{data.duration} min</strong>
            </div>

            <div className="metric">
              <span>Calorías estimadas</span>
              <strong>{data.calories} kcal</strong>
            </div>
          </div>

          <h2>Ejercicios</h2>

          <ul className="exercise-list">
            {data.exercises.map((exercise) => (
              <li key={exercise.name}>
                <span>{exercise.name}</span>
                <strong>
                  {exercise.repetitions} repeticiones
                </strong>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="button primary"
            disabled={registered}
            onClick={() => onAdd(data)}
          >
            {registered
              ? 'Agregado a mi plan'
              : 'Agregar a mi plan'}
          </button>
        </article>
      )}
    </section>
  )
}
