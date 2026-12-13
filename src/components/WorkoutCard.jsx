export default function WorkoutCard({ workout, onSelect }) {
  return (
    <article className="workout-card">
      <span className="category">{workout.category}</span>

      <h2>{workout.title}</h2>

      <p className="duration">
        Duración: {workout.duration} minutos
      </p>

      <button
        type="button"
        className="button primary"
        onClick={() => onSelect(workout.id)}
        aria-label={`Ver detalles de ${workout.title}`}
      >
        Ver detalles
      </button>
    </article>
  )
}
