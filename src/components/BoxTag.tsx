import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

/** Skewed label on top of a card ("Event", "Case", a date…). Its strip is placed above the card. */
export default function BoxTag({ children, color = 'cyan', className, reveal }: { children: ReactNode; color?: 'cyan' | 'yellow'; className?: string; reveal?: boolean }) {
  return (
    <div className={cn('flex w-full justify-center pt-5', className)} data-reveal={reveal ? '' : undefined}>
      <div className={`relative top-[13px] mx-[5px] -skew-x-9 border border-line bg-page-dark pt-[5px] pr-19 pb-[7px] pl-[73px] tracking-[.6px] uppercase max-sm:pr-[19px] max-sm:pl-4.5 ${color === 'yellow' ? 'text-yellow' : 'text-cyan'}`}>{children}</div>
    </div>
  );
}
