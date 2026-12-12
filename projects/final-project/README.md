Also include README.md in projects/final-project/ with:

Audience and problem statement: A reader managing a reading list, a book search with saved favorites (using Open Library)

Setup and run steps: cd projects cd final-project npm build dev npm run dev

API source and attribution notes: Open Library API built from public-domain library records. The Internet Archive does not assert any new copyright or other proprietary rights over any of the material in the Open Library database. There is no required attribution, but it is recommended to give credit.

accessibility / QA checks performed: The colors have been checked with webaim.org, and you can navigate between buttons with the Tab key. I have checked every function myself.

Known limitations or next steps: Requests are capped at 1 request per second. I keep getting 503 errors, which means Open Library is unavailable, but it's an issue on their side. You can save the same book as a favorite multiple times, and sometimes you need to click the details button twice to navigate to the details section.