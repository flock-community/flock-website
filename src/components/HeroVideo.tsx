// Self-hosted (public/assets/videos). Both start on a black frame, which the page shows while
// they load, so they have no poster.
export const SLOMO = '/assets/videos/flock-video-slomo.mp4';
export const SLOMO_REVERSE = '/assets/videos/flock-video-slomo-reverse-compressed.mp4';

/** Looping background video */
export default function HeroVideo({ src = SLOMO, className }: { src?: string; className?: string }) {
  // React drops the `muted` attribute when rendering to HTML, and browsers only autoplay
  // muted videos, so the <video> element is written as an HTML string.
  // width/height match the video's intrinsic size, so it doesn't jump from 300x150 when it loads.
  const video = `<video autoplay loop muted playsinline width="1920" height="1080"><source src="${src.replace(/&/g, '&amp;')}" type="video/mp4">Your browser does not support the video tag.</video>`;
  return <div className={className ? `header-hero-bg-video ${className}` : 'header-hero-bg-video'} dangerouslySetInnerHTML={{ __html: video }} />;
}
