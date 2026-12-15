import type { ElementType, ReactNode } from 'react';
import { cn } from '../lib/cn';
import { LABEL } from './BoxTag';
import Img from './Img';

const TAG_COLORS = { cyan: 'text-cyan', green: 'text-green', yellow: 'text-yellow' };

type Props = {
  /** label on the top edge */
  tag?: ReactNode;
  /** other content on the top edge, instead of a label */
  top?: ReactNode;
  tagColor?: keyof typeof TAG_COLORS;
  /** darker card on a light section */
  dark?: boolean;
  as?: ElementType;
  /** more labels next to the first (<CardTag>) */
  moreTags?: ReactNode;
  /** content on the bottom edge (a button) */
  footer?: ReactNode;
  /** content area: extra classes */
  className?: string;
  children: ReactNode;
};

/** Card with a label on its top edge and a button on its bottom edge (blog posts, cases, the
    home page pillars). Fills its column; give the column its width. */
export default function ContentCard({
  tag,
  top,
  tagColor = 'cyan',
  dark,
  as: Tag = 'div',
  moreTags,
  footer,
  className,
  children,
}: Props) {
  return (
    <Tag
      className="mt-5 flex h-full w-full flex-col flex-wrap items-start p-2.5 text-center max-lg:justify-center max-sm:p-0"
      data-reveal=""
    >
      <div className="flex w-full justify-center">
        {top ?? (
          <CardTag color={tagColor} dark={dark}>
            {tag}
          </CardTag>
        )}
        {moreTags}
      </div>
      <div
        className={cn(
          'flex h-full w-full flex-1 flex-col items-start justify-between border border-line bg-surface px-10 pt-6 pb-12 max-sm:px-[25px]',
          dark && 'bg-page max-sm:px-6 max-sm:pb-10',
          className,
        )}
      >
        {children}
      </div>
      {footer && <div className="relative -top-5 flex w-full justify-center">{footer}</div>}
    </Tag>
  );
}

/** Row of three content cards; one column on tablets and phones */
export const CARD_ROW =
  'relative z-4 flex w-full flex-wrap max-lg:static max-lg:grid max-lg:grid-cols-1 max-lg:gap-4 max-md:gap-0';

/** One of three columns of content cards; `spaced` adds room around the card */
export function CardColumn({ spaced, children }: { spaced?: boolean; children: ReactNode }) {
  return (
    <div
      role="listitem"
      className={cn(
        'flex w-[33%] flex-none flex-col items-start max-lg:w-full',
        spaced && 'p-3 max-lg:grow max-md:p-0',
      )}
    >
      {children}
    </div>
  );
}

/** Label on the top edge of a content card */
export function CardTag({
  color = 'cyan',
  dark,
  className,
  children,
}: {
  color?: keyof typeof TAG_COLORS;
  dark?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        LABEL,
        'border-line max-sm:pr-[19px] max-sm:pl-4.5',
        TAG_COLORS[color],
        dark ? 'bg-page' : 'bg-surface',
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Photo in a content card: fixed height per breakpoint, cropped */
export function CardThumbnail({ src, alt, sizes }: { src: string; alt?: string; sizes: string }) {
  return (
    <div className="relative mt-4 mb-6 flex h-[250px] w-full items-center justify-center max-lg:h-50 max-md:h-55 max-sm:h-auto">
      <Img src={src} alt={alt} className="relative z-0 size-full object-cover max-sm:block" sizes={sizes} />
    </div>
  );
}
