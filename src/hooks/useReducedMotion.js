import { useEffect, useState } from 'react'

export default function useReducedMotion() {
  const preference = '(prefers-reduced-motion: reduce)'
  const [reduced, setReduced] = useState(() => window.matchMedia(preference).matches)
  useEffect(() => {
    const query = window.matchMedia(preference)
    const update = (event) => setReduced(event.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}
