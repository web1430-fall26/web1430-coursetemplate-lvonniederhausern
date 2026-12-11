//THIS IS JUST SO I CAN TYPE JS ON A CLEAN PAGE. IT IT NOT TO BE USED
// render.js -  DOM rendering functions
const resultsPlace = document.getElementById('results-place');
const authorResults = document.getElementById('author-results');
// const bookList = document.getElementById('book-list');
// let favorites = JSON.parse(localStorage.getItem('favoriteBooks')) || [];

// showLoading()— clears the results region, shows loading message
export function showLoading(place) {
    let placeToInject = document.getElementById(place);
  if (place === 'results-place') {
    placeToInject = document.getElementById('results-place');
  } else if (place === 'author-results') {
    placeToInject = document.getElementById('author-results');
  }
    placeToInject.replaceChildren();
    const loadingMessage = document.createElement('p');
    loadingMessage.className = 'status-loading';
    loadingMessage.textContent = 'Loading…';
    loadingMessage.classList.add('aria-describedby');
    loadingMessage.setAttribute('aria-describedby', 'status: searching for data');
    placeToInject.appendChild(loadingMessage);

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
  }
}
