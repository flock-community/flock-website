import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

type Props = {
  id: string;
  title?: string;
  /** height / width */
  ratio?: number;
  className?: string;
  /** replaces YouTube's play button; position it (centred over the thumbnail) */
  playIcon?: ReactNode;
};

/**
 * YouTube video, click to play: shows the video's thumbnail and a play button; the player
 * (an iframe) is only loaded on click (src/scripts/modules/youtube.js). Loading YouTube's
 * player for every embed up front costs ~1 MB of scripts, cookies and fonts per video.
 */
export default function YouTube({ id, title = 'YouTube video', ratio = 480 / 854, className, playIcon }: Props) {
  return (
    // the iframe is added by the script, replacing the button
    <div
      style={{ paddingTop: `${ratio * 100}%` }}
      className={cn('relative w-full *:absolute *:inset-0 *:size-full *:border-0', className)}
    >
      <button
        type="button"
        className="group cursor-pointer bg-[#000] p-0"
        data-youtube={id}
        data-title={title}
        aria-label={`Video afspelen: ${title}`}
      >
        <img
          src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
          loading="lazy"
          alt=""
          width="480"
          height="360"
          className="size-full object-cover"
        />
        {playIcon ?? (
          <svg viewBox="0 0 68 48" aria-hidden="true" className="absolute top-1/2 left-1/2 h-12 w-17 -translate-1/2">
            <path
              className="fill-[#212121cc] transition-[fill] duration-200 group-hover:fill-[red] group-focus-visible:fill-[red]"
              d="M66.5 7.7c-.8-2.9-2.5-5.4-5.4-6.2C55.8.1 34 0 34 0S12.2.1 6.9 1.6c-3 .7-4.6 3.2-5.4 6.1C.1 13 0 24 0 24s.1 11 1.5 16.3c.8 2.9 2.5 5.4 5.4 6.2C12.2 47.9 34 48 34 48s21.8-.1 27.1-1.6c3-.7 4.6-3.2 5.4-6.1C67.9 35 68 24 68 24s-.1-11-1.5-16.3z"
            />
            <path d="M45 24 27 14v20" fill="#fff" />
          </svg>
        )}
      </button>
    </div>
  );
}
