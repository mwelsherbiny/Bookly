function createBookCard(book) {
    const isStarred = Boolean(getStarredBooks()[book.key]);

    const card = document.createElement("article");
    card.className = "book-card";

    const coverHtml = book.coverId
        ? `<img src="https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg?default=false"
                alt="${book.title}"
                onerror="this.parentElement.innerHTML = 'No Cover'">`
        : "No Cover";

    card.innerHTML = `
        <div class="book-cover">${coverHtml}</div>
        <div class="book-info">
            <h3>${book.title}</h3>
            <p class="book-author">${book.author}</p>
            ${book.year ? `<p class="book-year">${book.year}</p>` : ""}
        </div>
    `;

    const starBtn = document.createElement("button");
    starBtn.type = "button";
    starBtn.className = `star-btn ${isStarred ? "is-starred" : ""}`;
    starBtn.textContent = isStarred ? "★ Starred" : "☆ Star";

    starBtn.addEventListener("click", () => {
        const nowStarred = toggleStar(book);
        starBtn.classList.toggle("is-starred", nowStarred);
        starBtn.textContent = nowStarred ? "★ Starred" : "☆ Star";

        if (typeof showStarredBooks === "function") {
            showStarredBooks();
        }
    });

    card.appendChild(starBtn);
    return card;
}
