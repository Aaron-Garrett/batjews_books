# batjews_books

A blog of sorts where I can post books 1 chapter at a time.

Built with React + Vite. Every folder in `books/` becomes its own book page on the site, and
every Markdown file inside it becomes a chapter page. The home page is a library listing all
the books. No code changes are needed to add content.

## Adding content

```
books/
  my-book/
    book.json          optional: { "title", "author", "description", "order" }
    01-first-chapter.md
    02-second-chapter.md
    _unfinished.md     files starting with "_" are hidden
```

- **New book:** create a folder in `books/`. The folder name becomes the title
  (`my-book` -> "My Book") unless `book.json` says otherwise.
- **New chapter:** add a `.md` file. Chapters are ordered by filename, so number them
  (`01-`, `02-`, ...). The first `# Heading` in the file is the chapter title.
- **Order of books:** set `"order": 1`, `2`, ... in `book.json`; the rest are alphabetical.
- Chapters support standard Markdown plus GitHub-style tables, strikethrough and task lists.

## Running

```bash
npm install
npm run dev      # local dev server with hot reload
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```
