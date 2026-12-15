// Speaker pop-ups (/netwerk, src/components/Speaker.tsx): [data-popup-open] shows its sibling
// [data-popup]; any [data-popup-close] (or Escape) hides them all. Works for items added later (load more).
const OPEN = '[data-popup-open]';
const CLOSE = '[data-popup-close]';
const POPUP = '[data-popup]';

// while a pop-up is open the fixed nav fades out (as in the original interaction)
const closeAll = () => {
  document.querySelectorAll(`${POPUP}.is-open`).forEach((p) => p.classList.remove('is-open'));
  document.documentElement.classList.remove('has-popup');
};

function activate(target) {
  const open = target.closest(OPEN);
  if (open) {
    const popup = open.parentElement.querySelector(POPUP);
    if (!popup) return true;
    popup.classList.add('is-open');
    document.documentElement.classList.add('has-popup');
    popup.querySelector(CLOSE)?.focus({ preventScroll: true });
    return true;
  }
  if (target.closest(CLOSE)) {
    closeAll();
    return true;
  }
  return false;
}

export function initPopups() {
  if (!document.querySelector(OPEN)) return;
  document.addEventListener('click', (e) => activate(e.target));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
    else if ((e.key === 'Enter' || e.key === ' ') && activate(e.target)) e.preventDefault();
  });
}
