// main.js - entry point: imports and initializes everything
import { initSearch } from "./events.js"
import { renderBooks } from "./render.js"

document.addEventListener("DOMContentLoaded", async (event) => {
    initSearch();
    renderBooks();
    console.log("DOM loaded");
    // You can safely select and manipulate elements here
});
