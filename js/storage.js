const storageKey = "bookly_library";

function getLibrary() {
    const libraryData = localStorage.getItem(storageKey);
    if (libraryData == null) {
        return {};
    }
    return JSON.parse(libraryData);
}

function toggleLibraryBook(book) {
    const library = getLibrary();

    if (library[book.key]) {
        delete library[book.key];
        localStorage.setItem(storageKey, JSON.stringify(library));
        return false;
    }

    library[book.key] = { ...book, status: "To Read", notes: "" };
    localStorage.setItem(storageKey, JSON.stringify(library));
    return true;
}

function updateLibraryBook(bookKey, updates) {
    const library = getLibrary();
    if (!library[bookKey]) return;

    library[bookKey] = { ...library[bookKey], ...updates };
    localStorage.setItem(storageKey, JSON.stringify(library));
}

function removeLibraryBook(bookKey) {
    const library = getLibrary();
    delete library[bookKey];
    localStorage.setItem(storageKey, JSON.stringify(library));
}

function clearLibrary() {
    localStorage.removeItem(storageKey);
}
