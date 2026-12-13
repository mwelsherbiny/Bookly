const storageKey = "bookly_starred";

function getStarredBooks() {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
}

function toggleStar(book) {
    const starred = getStarredBooks();
    let isStarred = false;

    if (starred[book.key]) {
        delete starred[book.key];
        isStarred = false;
    } else {
        starred[book.key] = book;
        isStarred = true;
    }

    localStorage.setItem(storageKey, JSON.stringify(starred));
    return isStarred;
}

function clearStarredBooks() {
    localStorage.removeItem(storageKey);
}
