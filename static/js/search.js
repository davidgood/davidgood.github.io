(() => {
  const input = document.getElementById('search-input');
  const status = document.getElementById('search-status');
  const results = document.getElementById('search-results');
  if (!window.Fuse || !window.searchIndex) {
    status.textContent = 'Search could not load. Please refresh the page.';
    return;
  }

  const pages = new Map(window.searchIndex.map(page => [page.url, { ...page, tags: [] }]));
  for (const entry of document.getElementById('search-data').children) {
    const { url, tag, title, tags } = entry.dataset;
    if (tag) {
      // Respect in_search_index = false even when a page has tags.
      pages.get(url)?.tags.push(tag);
    } else {
      pages.set(url, { url, title, tags: JSON.parse(tags), body: entry.textContent.trim() });
    }
  }

  const fuse = new Fuse([...pages.values()], {
    keys: [
      { name: 'title', weight: 3 },
      { name: 'tags', weight: 2 },
      { name: 'body', weight: 1 }
    ],
    ignoreLocation: true,
    includeMatches: true,
    threshold: 0.22
  });

  // Fuse can report scattered character matches. Prefer the complete phrase
  // and use the longest matching fragment to position a fuzzy excerpt.
  function excerpt(body, query, matches) {
    if (body.length <= 200) return body;
    let at = body.toLowerCase().indexOf(query.toLowerCase());
    if (at < 0) {
      const match = matches.find(m => m.key === 'body');
      let longest = 0;
      for (const [start, end] of match?.indices || []) {
        if (end - start + 1 > longest) {
          longest = end - start + 1;
          at = start;
        }
      }
    }
    const start = Math.max(0, Math.min(at - 60, body.length - 200));
    const end = start + Math.max(200, query.length + 60);
    return (start ? '…' : '') + body.slice(start, end) + (end < body.length ? '…' : '');
  }

  function highlight(element, text, pattern) {
    // Keep both the indexed content and the user's query out of HTML parsing.
    text.split(pattern).forEach((part, i) => {
      if (i % 2) {
        const mark = document.createElement('mark');
        mark.textContent = part;
        element.append(mark);
      } else {
        element.append(part);
      }
    });
  }

  function render() {
    const query = input.value.trim();
    results.replaceChildren();
    status.textContent = '';
    if (!query) return;

    const hits = fuse.search(query);
    const limit = 20;
    status.textContent = hits.length > limit ? 'Showing 20 of ' + hits.length + ' results'
      : hits.length === 1 ? '1 result' : hits.length + ' results';
    if (!hits.length) return;

    const pattern = new RegExp('(' + query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    for (const { item, matches } of hits.slice(0, limit)) {
      const heading = document.createElement('h2');
      const link = document.createElement('a');
      link.href = item.url;
      highlight(link, item.title, pattern);
      heading.append(link);
      results.append(heading);
      if (item.body) {
        const summary = document.createElement('p');
        highlight(summary, excerpt(item.body, query, matches), pattern);
        results.append(summary);
      }
      if (item.tags.length) {
        const tags = document.createElement('p');
        tags.className = 's';
        highlight(tags, item.tags.join(' · '), pattern);
        results.append(tags);
      }
    }
  }

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(render, 150);
  });
  window.addEventListener('pageshow', render);
})();
