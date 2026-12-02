import { library } from '../lib/library.js'
import { bookHref } from '../lib/useHashRoute.js'

// The library index: one card per folder in /books, each linking to that
// book's own page.
export default function Home() {
  if (library.length === 0) {
    return (
      <section className="empty">
        <h1>No books yet</h1>
        <p>
          Create a folder in <code>books/</code> and drop a <code>.md</code> file into it.
        </p>
      </section>
    )
  }

  return (
    <>
      <h1 className="page-heading">Library</h1>
      <ul className="book-grid">
        {library.map((book) => (
          <li key={book.id}>
            <a className="book-card" href={bookHref(book.id)}>
              <h2>{book.title}</h2>
              {book.author && <p className="byline">by {book.author}</p>}
              {book.description && <p className="description">{book.description}</p>}
              <p className="meta">
                {book.chapters.length} {book.chapters.length === 1 ? 'chapter' : 'chapters'}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
