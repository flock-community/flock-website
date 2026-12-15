import type { CSSProperties, ReactNode } from 'react';
import { cn } from '../lib/cn';

/** Small skewed label (page tag, card tag): add border/background/text colours */
export const LABEL = 'relative top-[17px] border px-[21px] py-[7px] text-[15px] tracking-[.6px] uppercase -skew-x-9';

/** Strip above a card holding one or more <Tag>s */
export function TagStrip({
  children,
  className,
  reveal,
}: {
  children: ReactNode;
  className?: string;
  reveal?: boolean;
}) {
  return (
    <div className={cn('flex w-full justify-center pt-5', className)} data-reveal={reveal ? '' : undefined}>
      {children}
    </div>
  );
}

/** Skewed label on top of a card ("Event", "Case", a date…) */
export function Tag({
  children,
  color = 'cyan',
  style,
}: {
  children: ReactNode;
  color?: 'cyan' | 'yellow';
  style?: CSSProperties;
}) {
  return (
    <div
      style={style}
      className={`relative top-[13px] mx-[5px] -skew-x-9 border border-line bg-page-dark pt-[5px] pr-19 pb-[7px] pl-[73px] tracking-[.6px] uppercase max-sm:pr-[19px] max-sm:pl-4.5 ${color === 'yellow' ? 'text-yellow' : 'text-cyan'}`}
    >
      {children}
    </div>
  );
}

/** A strip with a single tag */
export default function BoxTag({
  children,
  color,
  className,
  reveal,
}: {
  children: ReactNode;
  color?: 'cyan' | 'yellow';
  className?: string;
  reveal?: boolean;
}) {
  return (
    <TagStrip className={className} reveal={reveal}>
      <Tag color={color}>{children}</Tag>
    </TagStrip>
  );
}
