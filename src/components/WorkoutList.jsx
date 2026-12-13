import { getWorkouts } from '../services/workoutsApi.js'
import { useRequest } from '../hooks/useRequest.js'
import WorkoutCard from './WorkoutCard.jsx'

export default function WorkoutList({ onSelect }) {
  const { data, loading, error } = useRequest(getWorkouts)

  if (loading) {
    return <p role="status">Cargando entrenamientos...</p>
  }

  if (error) {
    return <p role="alert" className="error">{error}</p>
  }

  return (
    <section aria-labelledby="catalog-title">
      <div className="section-heading">
        <h1 id="catalog-title">Entrenamientos disponibles</h1>
        <p>Selecciona un entrenamiento para conocer sus detalles.</p>
      </div>

      {data.length === 0 ? (
        <p className="empty-state">
          No hay entrenamientos disponibles.
        </p>
      ) : (
        <div className="workout-grid">
          {data.map((workout) => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </section>
  )
}
