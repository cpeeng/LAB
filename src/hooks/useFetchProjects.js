import { useEffect, useState } from 'react'
import { loadProjects } from '../utils/api'

export default function useFetchProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    loadProjects(window.location.search)
      .then((data) => alive && setProjects(data))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false))
    return () => { alive = false }
  }, [])

  return { projects, setProjects, loading, error }
}
