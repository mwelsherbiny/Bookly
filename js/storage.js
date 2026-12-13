const STORAGE_KEY = "bookly_starred";

function getStarredBooks() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
}

function toggleStar(book) {
    const starred = getStarredBooks();

    if (starred[book.key]) {
        delete starred[book.key];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(starred));
        return false;
    }

    starred[book.key] = book;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(starred));
    return true;
}

function clearStarredBooks() {
    localStorage.removeItem(STORAGE_KEY);
}
