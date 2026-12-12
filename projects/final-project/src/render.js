// render.js -  DOM rendering functions
const resultsPlace = document.getElementById('results-place');
const authorResults = document.getElementById('author-results');
// const bookList = document.getElementById('book-list');
// let favorites = JSON.parse(localStorage.getItem('favoriteBooks')) || [];

// showLoading()— clears the results region, shows loading message
export function showLoading(place) {
  if (place === 'results-place') {
    resultsPlace.replaceChildren();
    const loadingMessage = document.createElement('p');
    loadingMessage.className = 'status-loading';
    loadingMessage.textContent = 'Loading…';
    loadingMessage.classList.add('aria-describedby');
    loadingMessage.setAttribute('aria-describedby', 'status: searching for data');
    resultsPlace.appendChild(loadingMessage);
  } else if (place === 'author-results') {
    authorResults.replaceChildren();
    const loadingMessage = document.createElement('p');
    loadingMessage.className = 'status-loading';
    loadingMessage.textContent = 'Loading…';
    loadingMessage.classList.add('aria-describedby');
    loadingMessage.setAttribute('aria-describedby', 'status: searching for data');
    authorResults.appendChild(loadingMessage);
  }else {
    const placeToInject = document.getElementById(place);
    placeToInject.replaceChildren();
    const loadingMessage = document.createElement('p');
    loadingMessage.className = 'status-loading';
    loadingMessage.textContent = 'Loading…';
    loadingMessage.classList.add('aria-describedby');
    loadingMessage.setAttribute('aria-describedby', 'status: searching for data');
    placeToInject.appendChild(loadingMessage);
  }
}

// showError(message)— clears the results region, shows error
export function showError(message, place) {
  if (place === 'results-place') {
    resultsPlace.replaceChildren();
    const errorMessage = document.createElement('p');
    errorMessage.className = 'status-error';
    errorMessage.textContent = message;
    errorMessage.classList.add('aria-describedby');
    errorMessage.setAttribute('aria-describedby', message);
    resultsPlace.appendChild(errorMessage);
  } else if (place === 'author-results') {
    authorResults.replaceChildren();
    const errorMessage = document.createElement('p');
    errorMessage.className = 'status-error';
    errorMessage.textContent = message;
    errorMessage.classList.add('aria-describedby');
    errorMessage.setAttribute('aria-describedby', message);
    authorResults.appendChild(errorMessage);
  }else {
    const placeToInject = document.getElementById(place);
    placeToInject.replaceChildren();
    const errorMessage = document.createElement('p');
    errorMessage.className = 'status-error';
    errorMessage.textContent = message;
    errorMessage.classList.add('aria-describedby');
    errorMessage.setAttribute('aria-describedby', message);
    placeToInject.appendChild(errorMessage);
  }
}

// showEmpty()— clears the results region, shows "no results" message
export function showEmpty(place) {
  if (place === 'results-place') {
    resultsPlace.replaceChildren();
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'status-empty';
    emptyMessage.textContent = 'No results found.';
    emptyMessage.classList.add('aria-describedby');
    emptyMessage.setAttribute('aria-describedby', 'status: no results found');
    resultsPlace.appendChild(emptyMessage);
  } else if (place === 'author-results') {
    authorResults.replaceChildren();
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'status-empty';
    emptyMessage.textContent = 'No results found.';
    emptyMessage.classList.add('aria-describedby');
    emptyMessage.setAttribute('aria-describedby', 'status: no results found');
    authorResults.appendChild(emptyMessage);
  } else {
    const placeToInject = document.getElementById(place);
    placeToInject.replaceChildren();
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'status-empty';
    emptyMessage.textContent = 'No results found.';
    emptyMessage.classList.add('aria-describedby');
    emptyMessage.setAttribute('aria-describedby', 'status: no results found');
    placeToInject.appendChild(emptyMessage);
  }
}

export function hideLoading(place) {
  const container = document.getElementById(place);
  container?.querySelector('.status-loading')?.remove();
}


// renderResults(items)    — renders an array of normalized objects to the DOM
export function renderResults(items) { 
  resultsPlace.replaceChildren();
 items.forEach(item => {
    const itemCard = document.createElement('article');
    itemCard.className = 'item-card';

    const title = document.createElement('h2');
    title.textContent = item.title;

    const author = document.createElement('p');
    author.className = 'book-author';
    author.textContent = `by ${item.author}`;

    const year = document.createElement('p');
    year.className = 'book-year';
    year.textContent = item.year;

    const detailsBtn = document.createElement('button');
    detailsBtn.className = 'details-button';
    detailsBtn.textContent = 'Details';

    const favBtn = document.createElement('button');
    favBtn.className = 'fav-button';
    favBtn.textContent = 'Favorite';

    const editions = document.createElement('p');
    editions.className = 'book-editions';
    editions.hidden = true;
    editions.textContent = item.editions;

    const language = document.createElement('p');
    language.className = 'book-language';
    language.hidden = true;
    language.textContent = item.language;

    const ebookAccess = document.createElement('p');
    ebookAccess.className = 'book-ebook-access';
    ebookAccess.hidden = true;
    ebookAccess.textContent = item.ebookAccess;

    itemCard.append(
        title,
        author,
        year,
        detailsBtn,
        favBtn,
        editions,
        language,
        ebookAccess
    );

    resultsPlace.appendChild(itemCard);
});
}

export function renderAuthorResults(items) { 
  authorResults.replaceChildren();
 items.forEach(item => {
    const authorlist = document.createElement('li');
    authorlist.className = 'author-list';

    const work = document.createElement('li');
    work.textContent = item.title + ' by ' + item.author + ' (' + item.year + ')';

    authorlist.append(
        work,
    );

    authorResults.appendChild(authorlist);
});
}


import { getFavorites } from './state.js';
const bookList = document.getElementById('book-list');

export function renderBooks() {
  const favorites = getFavorites();
  
  // Clear the current HTML list so we don't duplicate items
  bookList.replaceChildren();

  favorites.forEach((book, index) => {
    const li = document.createElement('li');
    li.textContent = `${book.title} ${book.author} `;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.dataset.index = index;

    li.appendChild(deleteBtn);
    bookList.appendChild(li);
  });
}