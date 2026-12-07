Rationale (rationale.md)
Write 6–8 sentences addressing:

Who is this app for, and what problem does it solve for them?

 This is for readers who want to search for their favorite books, learn more details about them, and save them to their favorites list.

Walk through one complete user flow from initial load to seeing a result — what happens at each step in the code?

the api loads the initial cards. The user enters a search query and requests the search query from the api. the api loads the new cards based on the search. On the card, when the details button is clicked, the page will scroll to the details section, where more info on the selected book will be. This is gathered from the card info; there is data labeled as hidden for the card. That info is displayed in the details section. Then, if the favorites button is clicked. the title and author are listed in the favorite books section. This list can be added to and have its contents removed as well.

How does your normalization function protect the rest of the app from API inconsistency?

If there is missing data, the normalization function fills the empty section with "unknown"; this removes any null values.

What would you need to change to support a different API with the same UI?

I would have to change the fetch and normalize functions to access the data from the api. Then the site would have to be changed to match the data given from the api.

What did you learn from the API viability check, and how did it change your implementation decisions?

Originally, I was going to use the weather api but I wasn't able to get it to work. The API viability check helped me switch to the open library api so I could implement my code correctly.