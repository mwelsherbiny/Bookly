const authorForm = document.getElementById("author-search-form");

if (authorForm) {
    const authorInput = document.getElementById("author-input");
    const statusEl = document.getElementById("author-status");
    const detailEl = document.getElementById("author-detail");
    const resultsEl = document.getElementById("author-results");

    let currentQuery = "";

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

    async function searchAuthors() {
        if (!currentQuery) return;

        statusEl.textContent = "Searching authors...";
        resultsEl.innerHTML = "";
        if (detailEl) detailEl.innerHTML = "";

        try {
            const authors = await fetchAuthors(currentQuery);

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

    authorForm.addEventListener("submit", (e) => {
        e.preventDefault();
        currentQuery = authorInput.value.trim();
        searchAuthors();
    });

    resultsEl.addEventListener("click", async (e) => {
        const card = e.target.closest(".author-card");
        if (!card || !detailEl) return;

        detailEl.innerHTML = "<p>Loading author details...</p>";

        try {
            const author = await fetchAuthorDetails(card.dataset.id);
            detailEl.innerHTML = `
                <div class="author-bio-box">
                    <h3>${author.name}</h3>
                    <p>${author.bio}</p>
                </div>
                <div class="author-works"></div>
            `;
            const worksContainer = detailEl.querySelector(".author-works");
            author.works.forEach((work) => worksContainer.appendChild(createBookCard(work)));
        } catch {
            detailEl.innerHTML = "<p>Could not load author details.</p>";
        }
    });
}
