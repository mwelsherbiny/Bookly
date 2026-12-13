const form = document.getElementById("author-search-form");
const input = document.getElementById("author-input");
const statusEl = document.getElementById("author-status");
const resultsEl = document.getElementById("author-results");
const detailEl = document.getElementById("author-detail");

function createAuthorCard(author) {
    return `
        <article class="author-card" data-id="${author.id}">
            <div class="book-cover">
                <img src="https://covers.openlibrary.org/a/olid/${author.id}-M.jpg?default=false"
                     alt="${author.name}"
                     onerror="this.parentElement.textContent = 'No Cover'">
            </div>
            <h3>${author.name}</h3>
            ${author.birthDate ? `<p>Born: ${author.birthDate}</p>` : ""}
            ${author.topWork ? `<p>Top work: ${author.topWork}</p>` : ""}
            <p>${author.workCount} works</p>
        </article>
    `;
}

async function searchAuthors(query) {
    statusEl.textContent = "Searching authors...";
    resultsEl.innerHTML = "";
    detailEl.innerHTML = "";

    try {
        const authors = await fetchAuthors(query);

        if (authors.length === 0) {
            statusEl.textContent = "No authors found.";
            return;
        }

        statusEl.textContent = "";
        resultsEl.innerHTML = authors.map(createAuthorCard).join("");
    } catch {
        statusEl.textContent = "Something went wrong. Please try again.";
    }
}

async function showAuthorDetails(authorId) {
    detailEl.innerHTML = "<p>Loading author details...</p>";

    try {
        const author = await fetchAuthorDetails(authorId);

        detailEl.innerHTML = `
            <div class="author-bio-box">
                <h3>${author.name}</h3>
                <p>${author.bio}</p>
            </div>
            <div class="author-works"></div>
        `;

        const worksEl = detailEl.querySelector(".author-works");
        author.works.forEach((work) => worksEl.appendChild(createBookCard(work)));
    } catch {
        detailEl.innerHTML = "<p>Could not load author details.</p>";
    }
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (query) searchAuthors(query);
});

resultsEl.addEventListener("click", (e) => {
    const card = e.target.closest(".author-card");
    if (card) showAuthorDetails(card.dataset.id);
});
