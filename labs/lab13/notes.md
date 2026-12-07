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
2. Render-blocking requests
What you changed: <link rel="stylesheet" href="style.css"> changed to <link rel="preload" href="/style.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="/style.css"></noscript>
The file and line number: index.html line 8-10
Why the fix addresses the issue: loading it asynchronously makes it so it doesnt block rendering.

3. Minify JavaScript
What you changed: I ran a preivew rather than a dev
The file and line number:  none
Why the fix addresses the issue: vite skips minification during development so lighthouse estimates there are 255 KiB in savings

4. Browser errors were logged to the console
What you changed: added a public folder with a favicon.ico page, from favicon.io, and added <link rel="icon" href="data:," /> inside <head> of index.html
The file and line number: index.html page 11. public folder with favicon.ico inside.
Why the fix addresses the issue: i needed to add a favicon.ico file to my projects' directory so its no longer missing.

5. Document does not have a meta description 
What you changed: i added a meta description.
The file and line number: index.html line 6 <meta name="description" content="Search books by title using the Open Library API.">
Why the fix addresses the issue: a meta description  enables crawlers to better understand my  app’s content.


6. robots.txt is not valid
What you changed: i added a robots.txt file into my public folder with User-agent: * Allow: / .
The file and line number:  robots.txt lines 1-2 User-agent: * Allow: / 
Why the fix addresses the issue: crawlers and lighthouse expect plain text not html tags. this adds the missing txt file and the plain text needed.

Part 4: Run the audit again
## Final scores (mobile)
- Performance: 91 (+3 from baseline)
- Accessibility: 100 (same as baseline)
- Best Practices: 96
- SEO: 91

Process reflection (in notes.md)
Answer in 4–6 sentences:

Which Lighthouse issue surprised you most and why?

The lighthouse issue that surprised me the most was the need for a public folder with a favicon.ico file and a robots.txt file. I didn't really know what those were, and it took me a second to figure out what it needed exactly.

Which fix had the biggest impact on your scores?

Switching from running in dev mode to preview helped remove the JavaScript minification issue and improved my score in the Performance category.  

What is one accessibility issue that Lighthouse cannot detect automatically, and how would you test for it?

Lighthouse cannot test keyboard taps or keyboard navigation. That has to be tested manually by me with an actual keyboard; Lighthouse checks code and rules, not manual input. So to test it, you would need to unplug your mouse and try navigating the page with only the keyboard.
