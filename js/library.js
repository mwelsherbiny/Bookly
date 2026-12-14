const resultsEl = document.getElementById("library-results");

if (resultsEl) {
    const statusEl = document.getElementById("library-status");
    const clearBtn = document.getElementById("clear-library");
    const modalTitle = document.getElementById("notes-modal-title");
    const notesTextarea = document.getElementById("notes-textarea");
    const saveNotesBtn = document.getElementById("save-notes");
    const notesModal = new bootstrap.Modal(document.getElementById("notes-modal"));

    let activeBookKey = null;

    function createLibraryCard(book) {
        const col = document.createElement("div");
        col.className = "col-12 col-sm-6 col-md-3";

        const cover = book.coverId
            ? `<img src="https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg?default=false" alt="Book cover" class="w-100 h-100 object-fit-cover" onerror="this.parentElement.textContent = 'No Cover'">`
            : "No Cover";

        col.innerHTML = `
            <article class="card h-100">
                <div class="book-cover ratio ratio-4x3 rounded-top overflow-hidden">
                    <div class="d-flex align-items-center justify-content-center text-muted">${cover}</div>
                </div>
                <div class="card-body d-flex flex-column">
                    <h6>${book.title}</h6>
                    <p class="small text-muted mb-1">${book.author}</p>
                    ${book.year ? `<p class="small text-muted mb-2">${book.year}</p>` : ""}
                    <select class="form-select form-select-sm mt-auto mb-2">
                        <option value="To Read">To Read</option>
                        <option value="Reading">Reading</option>
                        <option value="Finished">Finished</option>
                    </select>
                    <div class="d-flex gap-2">
                        <button type="button" class="btn btn-sm ${book.notes ? "btn-secondary" : "btn-outline-secondary"} flex-fill notes-btn">Notes</button>
                        <button type="button" class="btn btn-sm btn-outline-danger flex-fill remove-btn">Remove</button>
                    </div>
                </div>
            </article>
        `;

        const statusSelect = col.querySelector("select");
        statusSelect.value = book.status || "To Read";
        statusSelect.addEventListener("change", () => {
            updateLibraryBook(book.key, { status: statusSelect.value });
        });

        col.querySelector(".notes-btn").addEventListener("click", () => {
            activeBookKey = book.key;
            modalTitle.textContent = `Notes: ${book.title}`;
            notesTextarea.value = book.notes || "";
            notesModal.show();
        });

        col.querySelector(".remove-btn").addEventListener("click", () => {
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
        books.forEach((book) => resultsEl.appendChild(createLibraryCard(book)));
    }

    saveNotesBtn.addEventListener("click", () => {
        if (!activeBookKey) return;
        updateLibraryBook(activeBookKey, { notes: notesTextarea.value });
        notesModal.hide();
        showLibrary();
    });

    clearBtn.addEventListener("click", () => {
        clearLibrary();
        showLibrary();
    });

    showLibrary();
}
