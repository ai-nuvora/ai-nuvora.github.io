document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const wrapper = document.createElement('div');
  wrapper.className = 'hero-logo';
  const img = document.createElement('img');
  // Use absolute path so it works from any page
  img.src = '/assets/images/logo/nuvora-icon-color.png';
  img.alt = 'Nuvora logo';
  wrapper.appendChild(img);
  hero.appendChild(wrapper);
});
