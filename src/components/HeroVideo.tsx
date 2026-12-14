import { cn } from '../lib/cn';

// Self-hosted (public/assets/videos). Both start on a black frame, which the page shows while
// they load, so they have no poster.
export const SLOMO = '/assets/videos/flock-video-slomo.mp4';
export const SLOMO_REVERSE = '/assets/videos/flock-video-slomo-reverse-compressed.mp4';

/** Looping background video, dimmed. Absolutely positioned against the nearest positioned
    ancestor (the viewport for a <Section>); its bottom margins trim it per breakpoint.
    `contained`: exactly covers that ancestor instead (the Days page headers). */
export default function HeroVideo({ src = SLOMO, contained }: { src?: string; contained?: boolean }) {
  // React drops the `muted` attribute when rendering to HTML, and browsers only autoplay
  // muted videos, so the <video> element is written as an HTML string.
  // width/height match the video's intrinsic size, so it doesn't jump from 300x150 when it loads.
  const video = `<video autoplay loop muted playsinline width="1920" height="1080"><source src="${src.replace(/&/g, '&amp;')}" type="video/mp4">Your browser does not support the video tag.</video>`;
  return (
    <div
      className={cn(
        'absolute inset-0 -order-1 flex flex-wrap content-start items-center justify-center self-center overflow-hidden text-center opacity-47 max-lg:h-full',
        contained ? 'z-1 h-full' : '-mb-19.5 max-lg:mb-0 max-md:mb-[437px] max-md:pb-173.5 max-sm:pb-[749px]',
      )}
      dangerouslySetInnerHTML={{ __html: video }}
    />
  );
}
