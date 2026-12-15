import type { ReactNode } from 'react';
import type { DaySlide as Slide, Edition } from '../lib/content';
import { cn } from '../lib/cn';
import { PATTERN_LINES } from './Card';
import Carousel from './Carousel';
import Container, { containerClass } from './Container';
import ContentCard, { CARD_ROW, CardThumbnail } from './ContentCard';
import { DaySlide, EditionCard } from './Days';
import { HeroTitle } from './Hero';
import HeroVideo, { SLOMO_REVERSE } from './HeroVideo';
import Section, { SectionTitle } from './Section';

const TAG_COLORS = ['green', 'yellow', 'cyan'] as const;

export type SummaryItem = { title: string; image: string; sizes: string; text: string };

/** "Kort samengevat": three numbered cards. `spaced`: extra room at the top, below a header
    whose content overlaps the section. */
export function Summary({ items, spaced }: { items: SummaryItem[]; spaced?: boolean }) {
  return (
    <Section variant="light" className={cn('relative max-lg:pb-16', spaced && 'pt-44 max-lg:pt-44 max-sm:pt-44')}>
      <Container>
        <SectionTitle>Kort samengevat</SectionTitle>
        <div className={CARD_ROW}>
          {items.map((item, i) => (
            <div key={item.title} className="flex flex-1 flex-col items-start max-sm:w-full max-sm:flex-none">
              {/* content stays at the top; titles keep two lines so photos and text line up */}
              <ContentCard tag={i + 1} tagColor={TAG_COLORS[i]} dark className="justify-start">
                <h3 className="mx-auto min-h-[2lh] text-center max-lg:min-h-0">{item.title}</h3>
                <CardThumbnail src={item.image} alt="" sizes={item.sizes} />
                <p className="relative mx-auto text-center text-body">
                  {item.text}
                  <br />
                </p>
              </ContentCard>
            </div>
          ))}
        </div>
      </Container>
      {PATTERN_LINES}
    </Section>
  );
}

/** "Impressie vorige edities" carousel */
export function Impressions({ slides }: { slides: Slide[] }) {
  return (
    <Carousel
      title={
        <>
          iMPRESSIE <br />
          VORIGE EDITIES
        </>
      }
    >
      {slides.map((slide, i) => (
        <DaySlide key={slide.id} slide={slide} n={i + 1} />
      ))}
    </Carousel>
  );
}

/** "Volgende editie" (none planned) and "Vorige edities" */
export function Editions({ editions }: { editions: Edition[] }) {
  return (
    <Section variant="light" className="relative max-lg:flex-col max-lg:pb-16">
      <Container size="medium" className="max-lg:flex">
        <div>
          <SectionTitle>volgende editie</SectionTitle>
          <div className="flex w-full flex-wrap justify-center">
            <div className="mt-7 flex w-full items-center justify-center bg-cyan p-2.5 font-body">
              Op dit moment zijn er geen aankomende events.
            </div>
          </div>
        </div>
      </Container>
      <Container size="medium" className="max-lg:flex">
        <div className="mt-5 flex w-full flex-wrap justify-center">
          <SectionTitle>Vorige edities</SectionTitle>
          <div className="flex w-full items-start justify-between max-md:flex-col">
            <div
              role="list"
              className="flex h-full w-full flex-row items-start gap-10 p-2.5 max-lg:justify-center max-md:flex-col"
            >
              {editions.map((edition) => (
                <EditionCard key={edition.id} edition={edition} />
              ))}
            </div>
          </div>
        </div>
      </Container>
      {PATTERN_LINES}
    </Section>
  );
}

type HeaderProps = {
  title: ReactNode;
  intro: string;
  /** shown in a box overlapping the next section */
  video?: ReactNode;
  /** above the next section's content (when the video box overlaps it) */
  raised?: boolean;
};

/** Hero of the Community Days, Flock. Days and Netwerk pages. Its bottom overlaps the next
    section, which leaves room for it at its top. */
export function DaysHeader({ title, intro, video, raised }: HeaderProps) {
  return (
    <header
      className={cn(
        'relative flex flex-col bg-[#000] px-[25px] pt-70 max-md:pt-60',
        raised ? 'z-10' : 'z-1 max-lg:z-0',
      )}
    >
      <HeroVideo src={SLOMO_REVERSE} contained />
      <div className={containerClass('wide', false, '-mt-19.5 text-left max-md:-mt-15.5')}>
        <HeroTitle>{title}</HeroTitle>
        <div className="relative flex flex-col items-center pb-20 max-lg:pb-10 max-sm:pb-5">
          <p className="mt-5 mb-7.5 max-w-125 text-center text-[17px] max-lg:mb-2.5">
            {intro}
            <br />
          </p>
        </div>
      </div>
      <Container>
        <Container size="small" overlap>
          <div className="flex w-full flex-wrap justify-center">
            {video ? (
              <article className="relative -mb-29 flex h-full w-full items-start p-2.5 max-lg:justify-center max-sm:p-0">
                <div
                  className="mt-5 flex size-full flex-1 flex-col items-start justify-between border border-line bg-black p-8.5 text-center max-md:p-3 max-sm:p-0"
                  data-reveal=""
                >
                  <div className="relative flex w-full flex-wrap items-center justify-center" />
                  {video}
                </div>
              </article>
            ) : (
              <div className="mt-5 -mb-29" />
            )}
          </div>
        </Container>
      </Container>
    </header>
  );
}
