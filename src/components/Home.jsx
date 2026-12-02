import { library } from '../lib/library.js'
import { chapterHref } from '../lib/useHashRoute.js'

// One section per folder in /books, each listing its chapters in order.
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
      {library.map((book) => (
        <section key={book.id} className="book" aria-labelledby={`book-${book.id}`}>
          <h2 id={`book-${book.id}`}>{book.title}</h2>
          {book.author && <p className="byline">by {book.author}</p>}
          {book.description && <p className="description">{book.description}</p>}
          <p className="meta">
            {book.chapters.length} {book.chapters.length === 1 ? 'chapter' : 'chapters'}
          </p>

          <ol className="chapter-list">
            {book.chapters.map((ch) => (
              <li key={ch.id}>
                <a href={chapterHref(book.id, ch.id)}>
                  <span className="chapter-num">{ch.number}</span>
                  <span className="chapter-title">{ch.title}</span>
                  <span className="chapter-time">{ch.minutes} min</span>
                </a>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  )
}
