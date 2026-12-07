// state.js holds the data and update logic that represents what the site is doing at a given moment
let favorites = JSON.parse(localStorage.getItem('favoriteBooks')) || [];

function saveState() {
  localStorage.setItem('favoriteBooks', JSON.stringify(favorites));
}

export function getFavorites() {
  return favorites;
}

export function addFavorite(book) {
  favorites.push(book);
  saveState();
}

export function removeFavorite(index) {
  favorites.splice(index, 1);
  saveState();
}