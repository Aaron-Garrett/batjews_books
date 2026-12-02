import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { bookHref, chapterHref } from '../lib/useHashRoute.js'

export default function Reader({ book, chapter }) {
  return (
    <article className="reader">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href="#/">Library</a>
        <span aria-hidden="true"> / </span>
        <a href={bookHref(book.id)}>{book.title}</a>
      </nav>

      <p className="chapter-kicker">
        Chapter {chapter.number} of {book.chapters.length} · {chapter.minutes} min read
      </p>
      <h1>{chapter.title}</h1>

      <div className="prose">
        <Markdown remarkPlugins={[remarkGfm]}>{chapter.body}</Markdown>
      </div>

      <nav className="pager" aria-label="Chapter navigation">
        {chapter.prev ? (
          <a className="prev" href={chapterHref(book.id, chapter.prev.id)}>
            <small>← Previous</small>
            {chapter.prev.title}
          </a>
        ) : (
          <span />
        )}
        {chapter.next ? (
          <a className="next" href={chapterHref(book.id, chapter.next.id)}>
            <small>Next →</small>
            {chapter.next.title}
          </a>
        ) : (
          <a className="next" href={bookHref(book.id)}>
            <small>The end</small>
            Back to {book.title}
          </a>
        )}
      </nav>
    </article>
  )
}
