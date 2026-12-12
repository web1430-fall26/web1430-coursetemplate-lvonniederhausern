Course Reflection – Final Project Milestone 5

1. What did you build? Describe the tool and its intended user in your own words. What problem does it solve, and for whom?

I built an open Library API that lets you search books by title and get more details about the books you select. You can add a book to a favorites list, and if you are curious about a specific author, you can search for books by author name. It's designed to be an easy way to access reading materials and to get details and more information on your favorite books.

2. What is the hardest technical problem you solved? Walk through how you approached it — what you tried first, where you got stuck, and how you worked through it.

I think one of the hardest technical problems I had to solve was working with the API in general and getting the actual published link to work. For a while, it would only work in dev but not on the final site. I ended up having to inspect the site and clear some browsing data and add little edits here and there to the api fetch request to ensure that it worked on the official site. I also kept getting 503 errors, which were issues on the Open Library API side, and I had to add a special error message for that.

3. What would you do differently if you started over? Be specific — architecture, tools, design, workflow, or scope. "I would plan better" is not specific enough.

If I were to start over, I would like to pick different colors. I picked the most contrasting colors I could find that passed WebAIM, but if I were to design the site myself, I would rather have them be something I like and match more of a cohesive theme. If I had more time, I would like to have added a checkout feature like an actual library site to mine, but for right now it's more of a research-based site. With the purpose being receiving information on the books rather than accessing them like in an actual library.

4. What does "accessible" mean to you now that it didn't at the start of the course? Give a concrete example from your project: something you built or fixed specifically because of an accessibility requirement.

I guess accessible to me means making a site as easy to use as possible. For every dynamic option on a site, you need to add the correct labels. You need to make it so your site is basically telling the user what it is doing. For example, for my mobile navigation menu, I had to make sure that it had an active toggle so that people knew when the navigation menu was open or closed. It wasn't too difficult, but it did take a lot more focus and time to ensure that it was properly stating what it was doing. The site needed to be able to explain or tell the user exactly what was happening on screen.

5. What are you most proud of in this project? This can be a technical decision, a design choice, a debugging breakthrough, or a habit you developed.

I think I'm most proud of my search function and my cards. It took a lot of effort to get them functional, and I'm proud that they give the results I want. I looked up a lot of my favorite books to see if the API has some of these obscure titles, and I've been able to access them. I think my hidden details were pretty clever. Each of the cards has the details of the book on it, but they're hidden, and that hidden information is passed into the details section without the user ever seeing it. I think that was a pretty clever trick I used, and I'm pretty proud of that.