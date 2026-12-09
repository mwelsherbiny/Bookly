const storageKey = "bookly_starred";

function getStarredBooks() {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
}

function toggleStar(book) {
    const starred = getStarredBooks();
    const isNowStarred = !starred[book.key];

    if (isNowStarred) {
        starred[book.key] = book;
    } else {
        delete starred[book.key];
    }

    localStorage.setItem(storageKey, JSON.stringify(starred));
    return isNowStarred;
}

function clearStarredBooks() {
    localStorage.removeItem(storageKey);
}
