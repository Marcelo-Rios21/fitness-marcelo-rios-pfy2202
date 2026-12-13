import { useState } from 'react'
import Header from './components/Header.jsx'
import WorkoutList from './components/WorkoutList.jsx'
import WorkoutDetail from './components/WorkoutDetail.jsx'
import WorkoutPlan from './components/WorkoutPlan.jsx'
import { loadPlan, savePlan } from './services/workoutPlan.js'
import './App.css'

function App() {
  const [view, setView] = useState('catalog')
  const [selectedId, setSelectedId] = useState(null)
  const [plan, setPlan] = useState(loadPlan)
  const [storageError, setStorageError] = useState(false)

  function selectWorkout(id) {
    setSelectedId(id)
    setView('detail')
  }

  function updatePlan(nextPlan) {
    setPlan(nextPlan)

    try {
      savePlan(nextPlan)
      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }

  function addWorkout(workout) {
    const { id, title, category, duration } = workout

    updatePlan([
      ...plan,
      {
        id,
        title,
        category,
        duration,
        completed: false,
      },
    ])
  }

  function completeWorkout(id) {
    updatePlan(
      plan.map((item) =>
        item.id === id
          ? { ...item, completed: true }
          : item,
      ),
    )
  }

  return (
    <>
      <Header view={view} onNavigate={setView} />

      <main className="app">
        {storageError && (
          <p role="alert" className="error">
            No fue posible guardar el plan en el navegador.
          </p>
        )}

        {view === 'catalog' && (
          <WorkoutList onSelect={selectWorkout} />
        )}

        {view === 'detail' && (
          <WorkoutDetail
            key={selectedId}
            id={selectedId}
            registered={plan.some(
              (item) => item.id === selectedId,
            )}
            onBack={() => setView('catalog')}
            onAdd={addWorkout}
          />
        )}

        {view === 'plan' && (
          <WorkoutPlan
            plan={plan}
            onComplete={completeWorkout}
          />
        )}
      </main>

      <footer className="footer">
        Fitness | Seguimiento de entrenamientos
      </footer>
    </>
  )
}

export default App
