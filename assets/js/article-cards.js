document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('article[data-article-card]'));
  if (!cards.length) return;

  const tasks = cards.map(card => {
    const link = card.querySelector('h3 a, .article-card-body a');
    if (!link) return Promise.resolve();
    const url = new URL(link.getAttribute('href'), location.href).href;
    return fetch(url, { credentials: 'same-origin' })
      .then(resp => resp.ok ? resp.text() : Promise.reject('not-ok'))
      .then(html => {
        const doc = new DOMParser().parseFromString(html, 'text/html');

        // 1) try meta og:image
        let img = doc.querySelector('meta[property="og:image"]')?.getAttribute('content');

        // 2) fallback: hero image or img.featured-image
        if (!img) {
          const heroImg = doc.querySelector('.hero img, img.featured-image, img.featured');
          if (heroImg) img = heroImg.src;
        }

        if (img) {
          const media = card.querySelector('.article-card-media');
          if (!media) return;
          const cat = media.querySelector('.article-card-cat');
          const imgEl = document.createElement('img');
          imgEl.src = img;
          imgEl.alt = (card.querySelector('h3 a')?.textContent || '').trim();
          imgEl.loading = 'lazy';
          if (cat) media.insertBefore(imgEl, cat);
          else media.prepend(imgEl);
          media.style.background = 'none';
        }
      })
      .catch(() => {
        // ignore individual failures
      });
  });

  Promise.allSettled(tasks).then(() => {
    document.body.classList.add('article-cards-images-loaded');
  });
});
