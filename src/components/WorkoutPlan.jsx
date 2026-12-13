export default function WorkoutPlan({ plan, onComplete }) {
  return (
    <section aria-labelledby="plan-title">
      <div className="section-heading">
        <h1 id="plan-title">Mi plan de entrenamiento</h1>
        <p>Registra y realiza el seguimiento de tus entrenamientos.</p>
      </div>

      {plan.length === 0 ? (
        <p className="empty-state">
          Todavía no has registrado entrenamientos.
        </p>
      ) : (
        <>
          <p className="plan-summary">
            Completados: {plan.filter((item) => item.completed).length}
            {' de '}
            {plan.length}
          </p>

          <div className="workout-grid">
            {plan.map((item) => (
              <article key={item.id} className="workout-card">
                <span className="category">{item.category}</span>
                <h2>{item.title}</h2>

                <p>Duración: {item.duration} minutos</p>

                <p
                  className={
                    item.completed
                      ? 'status completed'
                      : 'status pending'
                  }
                >
                  {item.completed ? 'Completado' : 'Pendiente'}
                </p>

                <button
                  type="button"
                  className="button primary"
                  disabled={item.completed}
                  onClick={() => onComplete(item.id)}
                >
                  {item.completed
                    ? 'Entrenamiento completado'
                    : 'Marcar como completado'}
                </button>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
