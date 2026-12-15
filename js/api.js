const apiBase = "https://openlibrary.org";

async function fetchBooks(query, sort = "") {
    const fields = "key,title,author_name,first_publish_year,cover_i";
    const url = `${apiBase}/search.json?q=${encodeURIComponent(query)}&fields=${fields}&sort=${sort}&limit=20`;
    const res = await fetch(url);
    const data = await res.json();

    const displayedBooks = [];
    for (let i = 0; i < data.docs.length; i++) {
        const book = {
            key: data.docs[i].key,
            title: data.docs[i].title || "Untitled",
            author: data.docs[i].author_name?.[0] || "Unknown Author",
            year: data.docs[i].first_publish_year || "",
            coverId: data.docs[i].cover_i || null,
        };
        displayedBooks.push(book);
    }
    
    return displayedBooks;
}

async function fetchAuthors(query) {
    const fields = "key,name,birth_date,top_work,work_count";
    const url = `${apiBase}/search/authors.json?q=${encodeURIComponent(query)}&fields=${fields}&limit=20`;
    const res = await fetch(url);
    const data = await res.json();

    const displayedAuthors = [];
    for (let i = 0; i < data.docs.length; i++) {
        const author = {
            id: data.docs[i].key,
            name: data.docs[i].name || "Unknown Author",
            birthDate: data.docs[i].birth_date || "",
            topWork: data.docs[i].top_work || "",
            workCount: data.docs[i].work_count || 0,
        };
        displayedAuthors.push(author);
    }

    return displayedAuthors;
}

async function fetchAuthorDetails(authorId) {
    const infoRes = await fetch(`${apiBase}/authors/${authorId}.json`);
    const infoData = await infoRes.json();

    const worksRes = await fetch(`${apiBase}/authors/${authorId}/works.json?limit=8`);
    const worksData = await worksRes.json();

    let works = [];
    for (let i = 0; i < worksData.entries.length; i++) {
        const work = {
            key: worksData.entries[i].key,
            title: worksData.entries[i].title || "Untitled",
            author: infoData.name || "Unknown Author",
            coverId: worksData.entries[i].covers?.[0] || null,
        };
        works.push(work);
    }

    // Open Library returns bio as either a string or { value: "..." }
    const bio = infoData.bio?.value || infoData.bio || "No biography available.";

    return {
        name: infoData.name || "Unknown Author",
        bio: bio,
        works: works,
    };
}
