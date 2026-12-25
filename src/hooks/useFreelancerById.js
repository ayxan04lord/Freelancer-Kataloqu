import { useState, useEffect } from 'react'
import { getFreelancerById } from '../services/api'

export function useFreelancerById(id) {
  const [freelancer, setFreelancer] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    let cancelled = false

    setLoading(true)
    setError(null)

    getFreelancerById(id)
      .then((data) => {
        if (!cancelled) setFreelancer(data)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [id])

  return { freelancer, loading, error }
}
