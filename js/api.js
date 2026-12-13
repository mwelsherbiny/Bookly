const API_BASE = "https://openlibrary.org";

async function fetchBooks(query, sort = "") {
    const url = `${API_BASE}/search.json?q=${encodeURIComponent(query)}&fields=key,title,author_name,first_publish_year,cover_i&sort=${sort}&limit=20`;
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

async function fetchAuthors(query) {
    const url = `${API_BASE}/search/authors.json?q=${encodeURIComponent(query)}&fields=key,name,birth_date,top_work,work_count&limit=20`;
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
    const infoRes = await fetch(`${API_BASE}/authors/${authorId}.json`);
    const info = await infoRes.json();

    const worksRes = await fetch(`${API_BASE}/authors/${authorId}/works.json?limit=8`);
    const worksData = await worksRes.json();

    const works = (worksData.entries || []).map((work) => ({
        key: work.key,
        title: work.title || "Untitled",
        author: info.name || "Unknown Author",
        year: "",
        coverId: work.covers?.[0] || null,
    }));

    const bio = typeof info.bio === "string" ? info.bio : info.bio?.value;

    return {
        name: info.name || "Unknown Author",
        bio: bio || "No biography available.",
        works,
    };
}
