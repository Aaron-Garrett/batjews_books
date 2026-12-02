import { chapterHref } from '../lib/useHashRoute.js'

// A single book's own page: title, details, and its chapter list.
export default function BookPage({ book }) {
  const first = book.chapters[0]

  return (
    <article className="book-page">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href="#/">Library</a>
        <span aria-hidden="true"> / </span>
        <span>{book.title}</span>
      </nav>

      <h1>{book.title}</h1>
      {book.author && <p className="byline">by {book.author}</p>}
      {book.description && <p className="description">{book.description}</p>}
      <p className="meta">
        {book.chapters.length} {book.chapters.length === 1 ? 'chapter' : 'chapters'}
      </p>

      {first && (
        <a className="start-button" href={chapterHref(book.id, first.id)}>
          Start reading
        </a>
      )}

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
    </article>
  )
}
