const resultsEl = document.getElementById("starred-results");
const statusEl = document.getElementById("starred-status");
const clearBtn = document.getElementById("clear-starred");

function showStarredBooks() {
    const books = Object.values(getStarredBooks());
    resultsEl.innerHTML = "";

    if (books.length === 0) {
        statusEl.textContent = "No starred books yet.";
        return;
    }

    statusEl.textContent = `${books.length} saved books`;
    books.forEach((book) => resultsEl.appendChild(createBookCard(book)));
}

clearBtn.addEventListener("click", () => {
    clearStarredBooks();
    showStarredBooks();
});

showStarredBooks();
