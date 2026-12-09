const bookForm = document.getElementById("book-search-form");

if (bookForm) {
    const bookInput = document.getElementById("book-input");
    const bookSort = document.getElementById("book-sort");
    const statusEl = document.getElementById("search-status");
    const resultsEl = document.getElementById("book-results");

    let currentQuery = "";

    async function searchBooks() {
        if (!currentQuery) return;

        statusEl.textContent = "Searching...";
        resultsEl.innerHTML = "";

        try {
            const sort = bookSort ? bookSort.value : "";
            const books = await fetchBooks(currentQuery, sort);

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

    bookForm.addEventListener("submit", (e) => {
        e.preventDefault();
        currentQuery = bookInput.value.trim();
        searchBooks();
    });

    if (bookSort) {
        bookSort.addEventListener("change", searchBooks);
    }
}
