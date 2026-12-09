function showStarredBooks() {
    const resultsEl = document.getElementById("starred-results");
    if (!resultsEl) return;

    const statusEl = document.getElementById("starred-status");
    const books = Object.values(getStarredBooks());

    resultsEl.innerHTML = "";

    if (books.length === 0) {
        if (statusEl) statusEl.textContent = "No starred books yet.";
        return;
    }

    if (statusEl) statusEl.textContent = `${books.length} saved books`;
    books.forEach((book) => resultsEl.appendChild(createBookCard(book)));
}

const starredResults = document.getElementById("starred-results");
if (starredResults) {
    showStarredBooks();

    const clearBtn = document.getElementById("clear-starred");
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            clearStarredBooks();
            showStarredBooks();
        });
    }
}
