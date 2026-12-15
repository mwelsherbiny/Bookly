const resultsEl = document.getElementById("library-results");
const statusEl = document.getElementById("library-status");
const clearBtn = document.getElementById("clear-library");
const notesTextarea = document.getElementById("notes-textarea");
const saveNotesBtn = document.getElementById("save-notes");

let activeBookKey = null;

function createLibraryCard(book) {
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
                <select class="form-select form-select-sm mt-auto mb-2">
                    <option>To Read</option>
                    <option>Reading</option>
                    <option>Finished</option>
                </select>
                <div class="d-flex gap-2">
                    <button type="button" class="btn btn-sm btn-secondary flex-fill notes-btn" data-bs-toggle="modal" data-bs-target="#notes-modal">Notes</button>
                    <button type="button" class="btn btn-sm btn-outline-danger flex-fill remove-btn">Remove</button>
                </div>
            </div>
        </article>
    `;

    const img = col.querySelector("img");
    if (img) {
        img.addEventListener("error", function () {
            img.parentElement.textContent = "No Cover";
        });
    }

    const statusSelect = col.querySelector("select");
    statusSelect.value = book.status;
    statusSelect.addEventListener("change", function () {
        updateLibraryBook(book.key, { status: statusSelect.value });
    });

    col.querySelector(".notes-btn").addEventListener("click", function () {
        activeBookKey = book.key;
        notesTextarea.value = book.notes;
    });

    col.querySelector(".remove-btn").addEventListener("click", function () {
        removeLibraryBook(book.key);
        showLibrary();
    });

    return col;
}

function showLibrary() {
    const books = Object.values(getLibrary());
    resultsEl.innerHTML = "";

    if (books.length === 0) {
        statusEl.textContent = "Your library is empty.";
        return;
    }

    statusEl.textContent = `Books in library: ${books.length}`;
    for (let i = 0; i < books.length; i++) {
        resultsEl.appendChild(createLibraryCard(books[i]));
    }
}

saveNotesBtn.addEventListener("click", function () {
    updateLibraryBook(activeBookKey, { notes: notesTextarea.value });
    showLibrary();
});

clearBtn.addEventListener("click", function () {
    clearLibrary();
    showLibrary();
});

showLibrary();
