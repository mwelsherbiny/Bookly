function createBookCard(book) {
    const isStarred = Boolean(getStarredBooks()[book.key]);

    const col = document.createElement("div");
    col.className = "col-6 col-md-3";

    const cover = book.coverId
        ? `<img src="https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg?default=false" alt="Book cover" class="w-100 h-100 object-fit-cover" onerror="this.parentElement.textContent = 'No Cover'">`
        : "No Cover";

    col.innerHTML = `
        <article class="card h-100">
            <div class="book-cover ratio ratio-4x3 rounded-top overflow-hidden">
                <div class="d-flex align-items-center justify-content-center text-muted">${cover}</div>
            </div>
            <div class="card-body d-flex flex-column">
                <h6>${book.title}</h6>
                <p class="small text-muted mb-1">${book.author}</p>
                ${book.year ? `<p class="small text-muted mb-2">${book.year}</p>` : ""}
            </div>
        </article>
    `;

    const starBtn = document.createElement("button");
    starBtn.type = "button";
    starBtn.className = isStarred ? "btn btn-sm btn-warning mt-auto" : "btn btn-sm btn-outline-secondary mt-auto";
    starBtn.textContent = isStarred ? "★ Starred" : "☆ Star";

    starBtn.addEventListener("click", () => {
        const nowStarred = toggleStar(book);
        starBtn.className = nowStarred ? "btn btn-sm btn-warning mt-auto" : "btn btn-sm btn-outline-secondary mt-auto";
        starBtn.textContent = nowStarred ? "★ Starred" : "☆ Star";

        if (typeof showStarredBooks === "function") {
            showStarredBooks();
        }
    });

    col.querySelector(".card-body").appendChild(starBtn);
    return col;
}

const bookForm = document.getElementById("book-search-form");

if (bookForm) {
    const bookInput = document.getElementById("book-input");
    const bookSort = document.getElementById("book-sort");
    const statusEl = document.getElementById("search-status");
    const resultsEl = document.getElementById("book-results");

    async function searchBooks() {
        const query = bookInput.value.trim();
        if (!query) {
            statusEl.textContent = "Please enter a search query.";
            return;
        }
        if (query.length < 3) {
            statusEl.textContent = "Please enter at least 3 characters.";
            return;
        }

        statusEl.textContent = "Searching...";
        resultsEl.innerHTML = "";

        try {
            const books = await fetchBooks(query, bookSort.value);

            if (books.length === 0) {
                statusEl.textContent = "No books found.";
                return;
            }

            statusEl.textContent = "Search complete. Showing results:";
            books.forEach((book) => resultsEl.appendChild(createBookCard(book)));
        } catch {
            statusEl.textContent = "Something went wrong.";
        }
    }

    bookForm.addEventListener("submit", (e) => {
        e.preventDefault();
        searchBooks();
    });

    bookSort.addEventListener("change", searchBooks);
}
