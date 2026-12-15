// Video lightbox (replaces the Webflow lightbox).
// <a href="#" data-lightbox-youtube="VIDEO_ID">…</a> opens the video in a modal <dialog>;
// Escape, the close button or a click on the backdrop closes it (and stops the video).
function buildDialog() {
  const dialog = document.createElement('dialog');
  dialog.className =
    'm-0 h-screen max-h-none w-screen max-w-none border-0 bg-[rgb(0_0_0/.9)] p-0 text-white backdrop:bg-transparent open:flex open:items-center open:justify-center';
  dialog.innerHTML = `
    <button type="button" class="absolute top-0 right-0 h-[2.6em] w-[4em] cursor-pointer border-0 bg-transparent p-0 text-[1.5rem]/none text-inherit opacity-80 hover:opacity-100 focus-visible:opacity-100" aria-label="Sluiten" data-lightbox-close>×</button>
    <div class="aspect-[940/528] w-[min(940px,84vw,calc(86vh*940/528))] *:size-full *:border-0" data-lightbox-frame></div>`;
  dialog.querySelector('[data-lightbox-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    dialog.querySelector('[data-lightbox-frame]').replaceChildren();
  });
  document.body.append(dialog);
  return dialog;
}

export function initLightbox() {
  let dialog;
  document.querySelectorAll('[data-lightbox-youtube]').forEach((trigger) => {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      dialog ??= buildDialog();
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube.com/embed/${trigger.dataset.lightboxYoutube}?autoplay=1`;
      iframe.title = trigger.getAttribute('aria-label') || 'Video';
      iframe.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
      iframe.allowFullscreen = true;
      dialog.querySelector('[data-lightbox-frame]').replaceChildren(iframe);
      dialog.showModal();
    });
  });
}
