// Click-to-play YouTube embeds (src/components/YouTube.tsx): the button with the thumbnail
// is replaced by YouTube's player, which starts playing right away.
export function initYouTube() {
  document.addEventListener('click', (e) => {
    const button = e.target.closest('button[data-youtube]');
    if (!button) return;
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${button.dataset.youtube}?autoplay=1`;
    iframe.title = button.dataset.title || 'YouTube video';
    iframe.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
    iframe.allowFullscreen = true;
    button.replaceWith(iframe);
    iframe.focus();
  });
}
