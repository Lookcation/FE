import { useCallback, useEffect, useState } from 'react'
import { getSalon, getSalons } from './salonApi'

type QueryState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error' }

function useSalonQuery<T>(load: () => Promise<T>) {
  const [state, setState] = useState<QueryState<T>>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    load().then(
      (data) => {
        if (active) setState({ status: 'success', data })
      },
      () => {
        if (active) setState({ status: 'error' })
      },
    )
    return () => {
      active = false
    }
  }, [load, attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt((previous) => previous + 1)
  }

  return { ...state, retry }
}

export function useSalonList() {
  return useSalonQuery(getSalons)
}

export function useSalonDetail(id: string) {
  const load = useCallback(() => getSalon(id), [id])
  return useSalonQuery(load)
}
