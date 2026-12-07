Also include README.md in projects/project-2/ with:

Audience and problem statement: A reader managing a reading list → a book search with saved favorites (using Open Library)

Setup and run steps: cd projects cd project-2 npm build dev npm run dev

API source and attribution notes: Open Library API built from public-domain library records. The Internet Archive does not assert any new copyright or other proprietary rights over any of the material in the Open Library database. There is no required attribution, but it is recommended.

accessibility / QA checks performed: The colors have been checked with webaim.org, and you can navigate between buttons with the Tab key.

Known limitations or next steps: Requests are capped at 1 request per second; you can save the same book as a favorite multiple times. Sometimes you need to click twice.