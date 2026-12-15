function createBookCard(book) {
    const inLibrary = Boolean(getLibrary()[book.key]);

    const col = document.createElement("div");
    col.className = "col-sm-6 col-md-3";

    const cover = book.coverId
        ? `<img src="https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg?default=false" alt="Book cover" class="w-100 h-100 object-fit-cover">`
        : "No Cover";

    col.innerHTML = `
        <article class="card h-100">
            <div class="bg-light d-flex align-items-center justify-content-center" style="height: 180px">
                ${cover}
            </div>
            <div class="card-body d-flex flex-column">
                <h6>${book.title}</h6>
                <p class="text-muted">${book.author}${book.year ? ` (${book.year})` : ""}</p>
                <button type="button" class="btn ${inLibrary ? "btn-success" : "btn-outline-secondary"} mt-auto">
                    ${inLibrary ? "In Library" : "Add to Library"}
                </button>
            </div>
        </article>
    `;

    // handles unavailable cover images
    const img = col.querySelector("img");
    if (img) {
        img.addEventListener("error", function () {
            img.parentElement.textContent = "No Cover";
        });
    }

    const actionBtn = col.querySelector("button");
    actionBtn.addEventListener("click", function () {
        const added = toggleLibraryBook(book);
        actionBtn.className = `btn ${added ? "btn-success" : "btn-outline-secondary"} mt-auto`;
        actionBtn.textContent = added ? "✓ In Library" : "+ Add to Library";
    });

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

            statusEl.textContent = "";
            for (let i = 0; i < books.length; i++) {
                resultsEl.appendChild(createBookCard(books[i]));
            }
        } catch {
            statusEl.textContent = "Something went wrong.";
        }
    }

    bookForm.addEventListener("submit", function (e) {
        e.preventDefault();
        searchBooks();
    });

    bookSort.addEventListener("change", searchBooks);
}
