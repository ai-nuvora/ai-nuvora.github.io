document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('#all-articles') || document.querySelector('#latest-articles') || document.querySelector('.card-grid');
  if (!container) return;

  // Fetch sitemap.xml and build article cards from blog/articles entries
  fetch('/sitemap.xml')
    .then(r => { if (!r.ok) throw new Error('sitemap fetch failed'); return r.text(); })
    .then(text => new window.DOMParser().parseFromString(text, 'application/xml'))
    .then(xml => {
      const locs = Array.from(xml.querySelectorAll('url > loc')).map(n => n.textContent).filter(u => u && u.includes('/blog/articles/'));
      if (!locs.length) return;

      // limit to first 50
      const urls = locs.slice(0, 50);
      const tasks = urls.map(u => fetch(u, { credentials: 'same-origin' })
        .then(r => r.ok ? r.text() : Promise.reject('article fetch failed'))
        .then(html => {
          const doc = new DOMParser().parseFromString(html, 'text/html');
          const ogTitle = doc.querySelector('meta[property="og:title"]')?.getAttribute('content') || doc.title || '';
          const ogDesc = doc.querySelector('meta[name="description"]')?.getAttribute('content') || doc.querySelector('meta[property="og:description"]')?.getAttribute('content') || '';
          const ogImage = doc.querySelector('meta[property="og:image"]')?.getAttribute('content') || doc.querySelector('.hero img, img.featured-image, img.featured')?.src || '';
          const date = doc.querySelector('meta[property="article:published_time"]')?.getAttribute('content') || doc.querySelector('meta[name="date"]')?.getAttribute('content') || '';
          // try to get category/section
          const section = doc.querySelector('meta[property="article:section"]')?.getAttribute('content') || '';

          return { url: u, title: ogTitle, description: ogDesc, image: ogImage, date, section };
        })
        .catch(() => null)
      );

      return Promise.all(tasks);
    })
    .then(results => {
      if (!results || !results.length) return;
      // Filter nulls and sort by date if available
      const items = results.filter(Boolean).sort((a,b) => {
        if (a.date && b.date) return new Date(b.date) - new Date(a.date);
        return 0;
      });

      // Build HTML
      container.innerHTML = '';
      items.forEach(it => {
        const article = document.createElement('article');
        article.className = 'article-card reveal';
        article.setAttribute('data-article-card', '');

        const tilt = document.createElement('div');
        tilt.className = 'article-card-tilt';

        const media = document.createElement('div');
        media.className = 'article-card-media';
        if (it.image) {
          const img = document.createElement('img');
          // convert absolute URLs to same-origin relative when possible
          img.src = it.image;
          img.alt = it.title || '';
          img.loading = 'lazy';
          media.appendChild(img);
        }
        if (it.section) {
          const span = document.createElement('span');
          span.className = 'article-card-cat';
          span.textContent = it.section;
          media.appendChild(span);
        }

        const body = document.createElement('div');
        body.className = 'article-card-body';
        const h3 = document.createElement('h3');
        const a = document.createElement('a');
        a.href = it.url;
        a.textContent = it.title || it.url;
        h3.appendChild(a);
        const p = document.createElement('p');
        p.textContent = it.description || '';
        const meta = document.createElement('div');
        meta.className = 'article-card-meta';
        if (it.section) {
          const s = document.createElement('span'); s.textContent = it.section; meta.appendChild(s);
        }
        if (it.date) {
          const d = document.createElement('span'); d.textContent = new Date(it.date).toLocaleDateString(); meta.appendChild(d);
        }

        const link = document.createElement('a');
        link.className = 'article-card-link';
        link.href = it.url;
        link.innerHTML = 'Read article <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

        body.appendChild(h3);
        body.appendChild(p);
        body.appendChild(meta);
        body.appendChild(link);

        tilt.appendChild(media);
        tilt.appendChild(body);
        article.appendChild(tilt);

        container.appendChild(article);
      });

      // Signal that new content exists
      document.body.classList.add('sitemap-cards-loaded');
    })
    .catch(err => {
      // fail silently
      // console.warn('sitemap-cards error', err);
    });
});
