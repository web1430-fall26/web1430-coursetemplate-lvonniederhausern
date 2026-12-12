// events.js - event listener setup
import { fetchData, fetchAuthorData } from './api.js';
import { normalizeData, normalizeAuthorData } from './normalize.js';
import { showLoading, showError, showEmpty, hideLoading, renderResults, renderBooks, renderAuthorResults} from './render.js';

const bar          = document.getElementById('search-bar');
const input         = document.getElementById('search-input');
const detailsButtons = document.getElementById('results-place');
const favButtons = document.getElementById('results-place');
const authorBar = document.getElementById('author-search');
const authorInput = document.getElementById('search-input-author');

let place = '';

//nav menu 
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.style.display ='';
    mobileMenu.setAttribute('aria-expanded', navLinks.classList.contains('active') ? 'false' : 'true');
  navLinks.classList.toggle('active');
    navLinks.addEventListener('click', () => {
        navLinks.style.display = 'none';
        mobileMenu.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('active');
    });
});

// details button click handler
detailsButtons.addEventListener('click', (event) => {
  if (event.target.classList.contains('details-button')) { //if details button is clicked add more info about the book
    const bookCard = event.target.closest('.item-card');
    const allCards = Array.from(document.querySelectorAll('.item-card'));
    // 2. Filter out the one you currently have
    const allOtherCards = allCards.filter(card => card !== bookCard);
    allOtherCards.forEach(card => card.classList.remove('selected'));
    bookCard.classList.add('selected');
    const detailView = document.getElementById('detail-view');

    const createEl = (tag, text, className) => {
      const el = document.createElement(tag);
      if (className) el.className = className;
      el.textContent = text;
      return el;
    };
    detailView.replaceChildren(
      createEl('h3', bookCard.querySelector('h2').textContent),
      createEl('p', `Author: written ${bookCard.querySelector('.book-author').textContent}`, 'book-author'),
      createEl('p', `Year: ${bookCard.querySelector('.book-year').textContent}`, 'book-year'),
      createEl('p', `Number of Editions: ${bookCard.querySelector('.book-editions').textContent}`, 'book-editions'),
      createEl('p', `Language: ${bookCard.querySelector('.book-language').textContent}`, 'book-language'),
      createEl('p', `eBook Access: ${bookCard.querySelector('.book-ebook-access').textContent}`, 'book-ebook-access')
    );
  }
    const detailView = document.getElementById('detail-view');
    detailsButtons.addEventListener('click', () => {
      detailView.focus({ preventScroll: true });
      detailView.scrollIntoView({ behavior: 'smooth' });
      detailView.classList.add('highlight-focus');
      detailView.addEventListener('blur', () => {
        detailView.classList.remove('highlight-focus');
      }, { once: true });
    });

});

// Search handler 
bar.addEventListener('submit', async (event) => {
  event.preventDefault();
  const query = input.value.trim();
  place = 'results-place'; // set the place variable to the results-place div

  if (!query) {
    showError('Please enter a search term.', place);
    return;
  }

  showLoading(place);

  try {
    const data = await fetchData(query);
    const books = normalizeData(data.docs);

    if (books.length === 0) {
      showEmpty(place);
    } else {
      renderResults(books);
    }
  } catch (error) {
    showError('Unable to load results. Please check your connection and try again.', place);
    console.error(error);
  } finally {
    hideLoading(place);
    console.log('sucsessful render');
  }
});

authorBar.addEventListener('submit', async (event) => {
  event.preventDefault();
  const query = authorInput.value.trim();
  place = 'author-results'; // set the place variable to the author-results div

  if (!query) {
    showError('Please enter a author name.', place);
    return;
  }

  showLoading(place);

  try {
    const data = await fetchAuthorData(query);
    const books = normalizeAuthorData(data.docs);

    if (books.length === 0) {
      showEmpty(place);
    } else {
      renderAuthorResults(books);
    }
  } catch (error) {
    showError('Unable to load results. Please check your connection and try again.', place);
    console.error(error);
  } finally {
    hideLoading(place);
    console.log('sucsessful render');
  }
});

export async function initSearch (){
  document.getElementById('page-site').setAttribute("hidden", true);
  document.getElementById('loading-site').removeAttribute("hidden");
  place = 'results-place';
  try{
    const initalLoadView = await fetchData("A");
    const firstBooks = normalizeData(initalLoadView.docs);
    renderResults(firstBooks);
  }catch (error){
    //showError('Unable to load site. Please check your connection and try again.', place);
    console.error(error);
    // If it's a 503, use your custom message. Otherwise, show a general friendly message.
    const is503 = error instanceof Error && error.message.includes('503');
    const userMessage = is503
      ? error.message
      : 'Unable to load site. Please check your connection and try again.';
    showError(userMessage, place);
    
  }finally{
    document.getElementById('loading-site').setAttribute("hidden", true);
    document.getElementById('page-site').removeAttribute("hidden");
    
  }
}


// main.js
import { addFavorite, removeFavorite } from './state.js';
//import { renderBooks } from './render.js';

const bookList = document.getElementById('book-list');
//const favButtons = document.getElementById('your-container-id'); // Make sure this matches your HTML

// // Display saved books on page load
// renderBooks();

// Add new books
favButtons.addEventListener('click', (event) => {
  if (event.target.classList.contains('fav-button')) {
    const bookCard = event.target.closest('.item-card');
    const allCards = Array.from(document.querySelectorAll('.item-card'));
    
    allCards.forEach(card => card.classList.remove('selected'));
    bookCard.classList.add('selected');

    const title = bookCard.querySelector('h2').textContent;
    const author = bookCard.querySelector('.book-author').textContent;

    addFavorite({ title, author });
    renderBooks();
  }
});

// Delete books
bookList.addEventListener('click', (event) => {
  if (event.target.classList.contains('delete-btn')) {
    const indexToRemove = Number(event.target.dataset.index);

    removeFavorite(indexToRemove);
    renderBooks();
  }
});

