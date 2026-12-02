import { useEffect } from 'react'
import { useHashRoute } from './lib/useHashRoute.js'
import { getBook, getChapter } from './lib/library.js'
import Home from './components/Home.jsx'
import BookPage from './components/BookPage.jsx'
import Reader from './components/Reader.jsx'

export default function App() {
  const route = useHashRoute()

  let page = <Home />
  let title = 'Batjews Books'

  if (route.name === 'book' || route.name === 'chapter') {
    const book = getBook(route.bookId)
    const chapter = route.name === 'chapter' ? getChapter(route.bookId, route.chapterId) : null

    if (book && route.name === 'book') {
      page = <BookPage book={book} />
      title = `${book.title} · Batjews Books`
    } else if (book && chapter) {
      page = <Reader book={book} chapter={chapter} />
      title = `${chapter.title} · ${book.title}`
    } else {
      page = <NotFound />
      title = 'Not found · Batjews Books'
    }
  }

  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <>
      <header className="site-header">
        <a href="#/" className="site-title">
          Batjews Books
        </a>
      </header>
      <main className="site-main">{page}</main>
    </>
  )
}

function NotFound() {
  return (
    <section className="empty">
      <h1>Page not found</h1>
      <p>
        That book or chapter doesn't exist. <a href="#/">Back to the library</a>
      </p>
    </section>
  )
}
