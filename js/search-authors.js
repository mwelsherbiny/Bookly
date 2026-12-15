const authorForm = document.getElementById("author-search-form");
const authorInput = document.getElementById("author-input");
const statusEl = document.getElementById("author-status");
const resultsEl = document.getElementById("author-results");
const detailEl = document.getElementById("author-detail");

function createAuthorCard(author) {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-md-3";

    col.innerHTML = `
        <article class="card h-100" role="button" data-bs-toggle="modal" data-bs-target="#author-modal">
            <div class="bg-light d-flex align-items-center justify-content-center" style="height: 180px">
                <img src="https://covers.openlibrary.org/a/olid/${author.id}-M.jpg?default=false"
                     alt="Author photo"
                     class="w-100 h-100 object-fit-cover">
            </div>
            <div class="card-body d-flex flex-column">
                <h6>${author.name}</h6>
                ${author.birthDate ? `<p class="text-muted">Born: ${author.birthDate}</p>` : ""}
                ${author.topWork ? `<p class="text-muted">Top work: ${author.topWork}</p>` : ""}
                <p class="text-muted mt-auto">${author.workCount} works</p>
            </div>
        </article>
    `;

    const img = col.querySelector("img");
    img.addEventListener("error", function () {
        img.parentElement.textContent = "No Cover";
    });

    col.addEventListener("click", function () {
        showAuthorDetails(author.id);
    });

    return col;
}

async function searchAuthors() {
    const query = authorInput.value.trim();
    if (query.length < 3) {
        statusEl.textContent = "Please enter at least 3 characters.";
        return;
    }

    statusEl.textContent = "Searching authors...";
    resultsEl.innerHTML = "";

    try {
        const authors = await fetchAuthors(query);

        if (authors.length === 0) {
            statusEl.textContent = "No authors found.";
            return;
        }

        statusEl.textContent = "";
        for (let i = 0; i < authors.length; i++) {
            resultsEl.appendChild(createAuthorCard(authors[i]));
        }
    } catch {
        statusEl.textContent = "Something went wrong.";
    }
}

async function showAuthorDetails(authorId) {
    detailEl.innerHTML = '<p class="text-muted">Loading author details...</p>';

    try {
        const author = await fetchAuthorDetails(authorId);

        detailEl.innerHTML = `
            <h5>${author.name}</h5>
            <p class="text-muted">${author.bio}</p>
            <div class="author-works row g-3"></div>
        `;

        const worksEl = detailEl.querySelector(".author-works");
        for (let i = 0; i < author.works.length; i++) {
            worksEl.appendChild(createBookCard(author.works[i]));
        }
    } catch {
        detailEl.innerHTML = '<p class="text-muted">Could not load author details.</p>';
    }
}

authorForm.addEventListener("submit", function (e) {
    e.preventDefault();
    searchAuthors();
});
