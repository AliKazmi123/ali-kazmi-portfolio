import { useEffect, useRef, useState } from 'react'

const cardsPerPage = 6

export default function useVisibleCards(entries) {
  const [limit, setLimit] = useState(cardsPerPage)
  const gridRef = useRef(null)
  const nextIndex = useRef(null)

  useEffect(() => {
    if (nextIndex.current === null) return
    gridRef.current?.children[nextIndex.current]?.focus()
    nextIndex.current = null
  }, [limit])

  function loadMore() {
    nextIndex.current = limit
    setLimit(limit + cardsPerPage)
  }

  return { cards: entries.slice(0, limit), gridRef, hasMore: limit < entries.length, loadMore }
}
