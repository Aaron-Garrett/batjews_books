// Builds the whole library from the /books folder at build time.
//
//   books/
//     <book-folder>/
//       book.json            (optional) { "title": "...", "author": "...", "description": "..." }
//       01-first-chapter.md  one file per chapter, ordered by filename
//       02-second-chapter.md
//       _draft.md            files starting with "_" are ignored (hidden drafts)
//
// Adding a folder or a file is all it takes; no code changes required.

const chapterFiles = import.meta.glob('/books/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const metaFiles = import.meta.glob('/books/*/book.json', {
  import: 'default',
  eager: true,
})

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

// "my-first-book" / "my_first_book" -> "My First Book"
// "01-the-beginning" -> "The Beginning"
function prettify(name) {
  return name
    .replace(/^\d+[-_.\s]*/, '')
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

// Pulls a leading "# Title" out of the markdown so we can show it as the
// chapter heading instead of rendering it twice.
function splitTitle(raw, fallback) {
  const match = raw.match(/^\s*#\s+(.+?)\s*\r?\n/)
  if (!match) return { title: fallback, body: raw }
  return { title: match[1], body: raw.slice(match[0].length) }
}

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length
}

function buildLibrary() {
  const books = new Map()

  for (const [path, raw] of Object.entries(chapterFiles)) {
    const [, , bookId, filename] = path.split('/') // ['', 'books', bookId, filename]
    if (filename.startsWith('_')) continue

    const chapterId = filename.replace(/\.md$/, '')
    const { title, body } = splitTitle(raw, prettify(chapterId))
    const words = countWords(body)

    if (!books.has(bookId)) books.set(bookId, { id: bookId, chapters: [] })
    books.get(bookId).chapters.push({
      id: chapterId,
      bookId,
      filename,
      title,
      body,
      words,
      minutes: Math.max(1, Math.round(words / 200)),
    })
  }

  const list = [...books.values()].map((book) => {
    const meta = metaFiles[`/books/${book.id}/book.json`] ?? {}
    book.chapters.sort((a, b) => collator.compare(a.filename, b.filename))
    book.chapters.forEach((ch, i) => {
      ch.number = i + 1
      ch.prev = book.chapters[i - 1] ?? null
      ch.next = book.chapters[i + 1] ?? null
    })
    return {
      ...book,
      title: meta.title ?? prettify(book.id),
      author: meta.author ?? null,
      description: meta.description ?? null,
      order: meta.order ?? null,
    }
  })

  // Books with an explicit "order" in book.json come first, then alphabetical.
  list.sort((a, b) => {
    if (a.order != null && b.order != null) return a.order - b.order
    if (a.order != null) return -1
    if (b.order != null) return 1
    return collator.compare(a.title, b.title)
  })

  return list
}

export const library = buildLibrary()

export function getBook(bookId) {
  return library.find((b) => b.id === bookId) ?? null
}

export function getChapter(bookId, chapterId) {
  return getBook(bookId)?.chapters.find((c) => c.id === chapterId) ?? null
}
