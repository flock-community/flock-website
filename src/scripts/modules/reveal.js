// Scroll reveal: adds .is-in once a [data-reveal] element enters the viewport;
// src/styles/base.css does the animation. Each element animates once.
const SELECTOR = '[data-reveal]';

export function initReveal() {
  const elements = document.querySelectorAll(SELECTOR);
  if (!elements.length) return;
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    }
  });
  elements.forEach((el) => observer.observe(el));
}
