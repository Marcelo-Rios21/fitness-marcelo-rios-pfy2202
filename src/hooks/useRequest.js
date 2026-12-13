import { useEffect, useState } from 'react'

export function useRequest(request, id) {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null,
  })

  useEffect(() => {
    let active = true

    request(id)
      .then((data) => {
        if (active) {
          setState({
            data,
            loading: false,
            error: null,
          })
        }
      })
      .catch((error) => {
        if (active) {
          setState({
            data: null,
            loading: false,
            error: error.message,
          })
        }
      })

    return () => {
      active = false
    }
  }, [request, id])

  return state
}
