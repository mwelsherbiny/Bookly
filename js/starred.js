function showStarredBooks() {
    const resultsEl = document.getElementById("starred-results");
    if (!resultsEl) return;

    const statusEl = document.getElementById("starred-status");
    const books = Object.values(getStarredBooks());
    resultsEl.innerHTML = "";

    if (books.length === 0) {
        statusEl.textContent = "No starred books yet.";
        return;
    }

    statusEl.textContent = `Saved books: ${books.length}`;
    books.forEach((book) => resultsEl.appendChild(createBookCard(book)));
}

const starredResults = document.getElementById("starred-results");

if (starredResults) {
    const clearBtn = document.getElementById("clear-starred");

    clearBtn.addEventListener("click", () => {
        clearStarredBooks();
        showStarredBooks();
    });

    showStarredBooks();
}
