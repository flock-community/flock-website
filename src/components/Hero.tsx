import type { ReactNode } from 'react';
import { cn } from '../lib/cn';
import { containerClass } from './Container';

/** Page title: big, centered; fades and grows in on page load (`className` may replace the
    animation) */
export function HeroTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h1
      className={cn(
        'mx-auto mb-5 text-center text-[5vw]/[90%] font-normal text-white max-lg:text-[9vw] max-sm:text-[11vw] motion-safe:animate-hero-in',
        className,
      )}
    >
      {children}
    </h1>
  );
}

/** Top of a page: the title, an intro below it, then `children`. Place inside
    <Section variant="hero">. */
export default function Hero({
  title,
  intro,
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className={containerClass('wide', false, '-mt-19.5 text-left max-md:-mt-15.5')}>
      <HeroTitle>{title}</HeroTitle>
      {intro && <div className="mx-auto mb-12.5 flex flex-col items-center text-center">{intro}</div>}
      {children}
    </header>
  );
}

/** The usual intro paragraph under a hero title */
export const HeroIntro = ({ children }: { children: ReactNode }) => (
  <p className="my-0 max-w-125" data-reveal="">
    {children}
  </p>
);
