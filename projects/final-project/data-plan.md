data-plan.md — covering the shape of one normalized data object (all properties, types, sources); what is stored in localStorage (key name, value shape, when it is written and read); which UI states exist (loading, empty, error, success, detail); and where each major piece of state lives.

Normalized data object: the book Dune.
Book{
    title: "Dune" 
    author: "Brian Herbert"
    year: 1999
    editions: 23
    language: "eng"
    ebookAccess: Available
}

localStorage:
favoriteBooks[
    {
       "title": "Dune",
        "author": "Frank Herbert"
    },
    {
        "title": "Project Hail Mary",
        "author": "Andy Weir"
    },
    {
        "title": "It",
        "author": "Stephen King "
    }
]

Which UI states exist:

loading: displays loading screen
empty: Displays "No results found." if no books match the search inquiry 
error: Displays error messages if there are issues accessing the api or search inquiry
success: displays book cards with title, author, and year. with a details button and favorite button.
detail: opens detail panel on selected book when the details button is pressed. 
author: list of books written by the same author.

where each major piece of state lives:

main.js: imports and initializes everything
api.js: fetch functions
normalize.js: normalizes data
render.js: renders everything to the DOM
events.js holds the event listeners
// any other JS files needed for organization.