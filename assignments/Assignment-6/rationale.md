Rationale (in rationale.md)
Write 4–6 sentences addressing:

How did you decide where to own the form data — in each step component or in App.vue — and why?

App.vue owns the form data; each step component receives and validates user input. After each step, the data is stored in App.vue. This makes it so all of the data is in one place where it can be easily accessed by any other function.

Where did you use computed() and what would have been more work without it?

I used computed() for my step indicator, where it calculates the total number of steps in the form; then the information is given to step indicator.vue for the step indication. It's helpful because if I ever add more steps, it can easily update. 

How did you handle focus management between steps, and why does it matter for keyboard users?

For focus management, I gave each page header an ID called step-intro. Then I had a function that would move focus to this header every time the page switched. This makes it so keyboard Users can easily tab through the site and access it since they will be at the top of the page.

What is one thing about Vue's reactivity system that surprised you while building this?

Vue has really good reactivity. It was nice to see the data automatically be input and saved in my formData. The moment a form was filled out, it automatically changed. And if there were any additions or changes, I didn't have to worry about missing those.