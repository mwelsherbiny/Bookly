const form = document.getElementById("book-search-form");
const input = document.getElementById("book-input");
const sortSelect = document.getElementById("book-sort");
const statusEl = document.getElementById("search-status");
const resultsEl = document.getElementById("book-results");

let currentQuery = "";

async function searchBooks() {
    if (!currentQuery) return;

    statusEl.textContent = "Searching...";
    resultsEl.innerHTML = "";

    try {
        const books = await fetchBooks(currentQuery, sortSelect.value);

        if (books.length === 0) {
            statusEl.textContent = "No books found.";
            return;
        }

        statusEl.textContent = "";
        books.forEach((book) => resultsEl.appendChild(createBookCard(book)));
    } catch {
        statusEl.textContent = "Something went wrong. Please try again.";
    }
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    currentQuery = input.value.trim();
    searchBooks();
});

sortSelect.addEventListener("change", searchBooks);
