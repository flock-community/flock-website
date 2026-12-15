import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

const VARIANTS = {
  default: '',
  /** first section of a page: room for the nav and page tag */
  hero: 'pt-50 max-lg:block max-lg:pt-50 max-md:pt-52.5 max-sm:pt-52.5',
  light: 'bg-surface pt-14 max-lg:pt-14 max-sm:pt-8',
  /** no side or bottom padding: content (lines, cards) runs to the edges */
  flush: 'px-0 pb-0 max-lg:block max-lg:pr-3 max-lg:pl-0 max-lg:pb-0 max-sm:px-3 max-sm:pb-0',
};

type Props = { variant?: keyof typeof VARIANTS; className?: string; id?: string; children: ReactNode };

/** A page section: vertical rhythm and side padding. Not positioned on purpose: hero videos
    inside it are placed against the viewport. */
export default function Section({ variant = 'default', className, id, children }: Props) {
  return (
    <section
      id={id}
      className={cn(
        'overflow-hidden px-[25px] py-20 max-lg:flex max-lg:px-10 max-lg:py-5 max-sm:block max-sm:px-6 max-sm:py-12',
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </section>
  );
}

/** Title of a section: centered, fades in when scrolled into view */
export function SectionTitle({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <h2 className={cn('mt-5 text-center max-sm:leading-[31px]', className)} data-reveal="">
      {children}
    </h2>
  );
}
