Part 1: Run the initial Lighthouse audit
## Baseline scores (mobile)
- Performance: 88
- Accessibility: 100
- Best Practices: 96
- SEO: 82

Part 2: Read and understand the audit
## Issues found

### Preformance
[Issue name] — [what it means in plain language] — [which element(s) affected]
1. Reduce unused JavaScript - Reduce unused JavaScript and defer loading scripts until they are required to decrease bytes consumed by network activity. Learn how to reduce unused JavaScript. - /@vite/client(localhost)
2. Render-blocking requests - Requests are blocking the page's initial render, which may delay LCP. Deferring or inlining can move these network requests out of the critical path. - /style.css(localhost)
3. Minify JavaScript - Minifying JavaScript files can reduce payload sizes and script parse time. - local host /src/main.js ect.

### Best Practices
4. Browser errors were logged to the console - Errors logged to the console indicate unresolved problems. They can come from network request failures and other browser concerns. Learn more about this errors in console diagnostic audit. - localhost :5173/favicon.ico:1


### SEO
5. Document does not have a meta description - Format your HTML in a way that enables crawlers to better understand your app’s content. - index.html
6. robots.txt is not valid - If your robots.txt file is malformed, crawlers may not be able to understand how you want your website to be crawled or indexed.  - index.html

Part 3: Fix the issues
Fix at least five of the issues you documented. For each fix, record:
5. 
What you changed: i added a meta description.
The file and line number: index.html line 6 <meta name="description" content="Search books by title using the Open Library API.">
Why the fix addresses the issue: a meta description  enables crawlers to better understand my  app’s content.
6. 
What you changed: 
The file and line number: 
Why the fix addresses the issue: 

Part 4: Run the audit again
## Final scores (mobile)
- Performance: XX (+/- from baseline)
- Accessibility: XX (+/- from baseline)
- Best Practices: XX
- SEO: XX

Process reflection (in notes.md)
Answer in 4–6 sentences:

Which Lighthouse issue surprised you most and why?
Which fix had the biggest impact on your scores?
What is one accessibility issue that Lighthouse cannot detect automatically, and how would you test for it?