const apiBase = "https://openlibrary.org";
const searchResultLimit = 20;

async function fetchBooks(query, sort = "", limit = searchResultLimit) {
    const fields = "key,title,author_name,first_publish_year,cover_i";
    const url = `${apiBase}/search.json?q=${encodeURIComponent(query)}&fields=${fields}&sort=${sort}&limit=${limit}`;
    const res = await fetch(url);
    const data = await res.json();

    return data.docs.map((book) => ({
        key: book.key,
        title: book.title || "Untitled",
        author: book.author_name?.[0] || "Unknown Author",
        year: book.first_publish_year || "",
        coverId: book.cover_i || null,
    }));
}

async function fetchAuthors(query, limit = searchResultLimit) {
    const fields = "key,name,birth_date,top_work,work_count";
    const url = `${apiBase}/search/authors.json?q=${encodeURIComponent(query)}&fields=${fields}&limit=${limit}`;
    const res = await fetch(url);
    const data = await res.json();

    return data.docs.map((author) => ({
        id: author.key.replace("/authors/", ""),
        name: author.name || "Unknown Author",
        birthDate: author.birth_date || "",
        topWork: author.top_work || "",
        workCount: author.work_count || 0,
    }));
}

async function fetchAuthorDetails(authorId) {
    const infoRes = await fetch(`${apiBase}/authors/${authorId}.json`);
    const info = await infoRes.json();

    const worksRes = await fetch(`${apiBase}/authors/${authorId}/works.json?limit=8`);
    const worksData = await worksRes.json();

    let works = [];
    if (worksData.entries) {
        works = worksData.entries.map((work) => ({
            key: work.key,
            title: work.title || "Untitled",
            author: info.name || "Unknown Author",
            year: "",
            coverId: work.covers?.[0] || null,
        }));
    }

    const bio = typeof info.bio === "string" ? info.bio : info.bio?.value;

    return {
        name: info.name || "Unknown Author",
        bio: bio || "No biography available.",
        works,
    };
}
