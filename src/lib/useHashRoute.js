import { useEffect, useState } from 'react'

// Minimal hash router so we don't need extra dependencies and the built site
// works on any static host:
//   #/                          library (list of books)
//   #/book/<bookId>             one book's page (its chapter list)
//   #/book/<bookId>/<chapterId> a chapter
function parse(hash) {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent)
  if (parts[0] === 'book' && parts[1]) {
    if (parts[2]) return { name: 'chapter', bookId: parts[1], chapterId: parts[2] }
    return { name: 'book', bookId: parts[1] }
  }
  return { name: 'home' }
}

export function bookHref(bookId) {
  return `#/book/${encodeURIComponent(bookId)}`
}

export function chapterHref(bookId, chapterId) {
  return `#/book/${encodeURIComponent(bookId)}/${encodeURIComponent(chapterId)}`
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash))

  useEffect(() => {
    const onChange = () => {
      setRoute(parse(window.location.hash))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
