export const PLAN_KEY = 'fitness-workout-plan'

export function loadPlan() {
  try {
    const stored = localStorage.getItem(PLAN_KEY)

    if (!stored) {
      return []
    }

    const plan = JSON.parse(stored)

    return Array.isArray(plan) ? plan : []
  } catch {
    return []
  }
}

export function savePlan(plan) {
  localStorage.setItem(PLAN_KEY, JSON.stringify(plan))
}
