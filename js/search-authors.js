const authorForm = document.getElementById("author-search-form");

if (authorForm) {
    const authorInput = document.getElementById("author-input");
    const statusEl = document.getElementById("author-status");
    const resultsEl = document.getElementById("author-results");
    const detailEl = document.getElementById("author-detail");

    function createAuthorCard(author) {
        const col = document.createElement("div");
        col.className = "col-12 col-sm-6 col-md-3";

        col.innerHTML = `
            <article class="card h-100" role="button">
                <div class="book-cover ratio ratio-4x3 rounded-top overflow-hidden">
                    <div class="d-flex align-items-center justify-content-center text-muted">
                        <img src="https://covers.openlibrary.org/a/olid/${author.id}-M.jpg?default=false"
                             alt="Author photo"
                             class="w-100 h-100 object-fit-cover"
                             onerror="this.parentElement.textContent = 'No Cover'">
                    </div>
                </div>
                <div class="card-body d-flex flex-column">
                    <h6>${author.name}</h6>
                    ${author.birthDate ? `<p class="small text-muted mb-1">Born: ${author.birthDate}</p>` : ""}
                    ${author.topWork ? `<p class="small text-muted mb-1">Top work: ${author.topWork}</p>` : ""}
                    <p class="small text-muted mb-0 mt-auto">${author.workCount} works</p>
                </div>
            </article>
        `;

        col.addEventListener("click", () => {
            showAuthorDetails(author.id);
        });

        return col;
    }

    async function searchAuthors() {
        const query = authorInput.value.trim();
        if (!query) {
            statusEl.textContent = "Please enter a search query.";
            return;
        }
        if (query.length < 3) {
            statusEl.textContent = "Please enter at least 3 characters.";
            return;
        }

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
            authors.forEach((author) => resultsEl.appendChild(createAuthorCard(author)));
        } catch {
            statusEl.textContent = "Something went wrong.";
        }
    }

    async function showAuthorDetails(authorId) {
        detailEl.innerHTML = '<p class="text-muted">Loading author details...</p>';
        detailEl.scrollIntoView();

        try {
            const author = await fetchAuthorDetails(authorId);

            detailEl.innerHTML = `
                <div class="card p-3 mb-3">
                    <h5>${author.name}</h5>
                    <p class="text-muted mb-0">${author.bio}</p>
                </div>
                <div class="author-works row g-3"></div>
            `;

            const worksEl = detailEl.querySelector(".author-works");
            author.works.forEach((work) => worksEl.appendChild(createBookCard(work)));
        } catch {
            detailEl.innerHTML = '<p class="text-muted">Could not load author details.</p>';
        }
    }

    authorForm.addEventListener("submit", (e) => {
        e.preventDefault();
        searchAuthors();
    });
}
