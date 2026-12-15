import type { ReactNode } from 'react';
import { cn } from '../lib/cn';
import { PATTERN_LINES } from './Card';
import Icon from './Icon';
import Img from './Img';

/** Section with a title and a looping carousel of <CarouselSlide>s, with prev/next arrows
    (src/scripts/modules/carousel.js) */
export default function Carousel({ title, children }: { title: ReactNode; children: ReactNode }) {
  const arrow = 'flex cursor-pointer items-center justify-center border-0 bg-cyan p-[19px]';
  return (
    <div className="relative overflow-hidden px-[25px] pb-16 max-lg:flex max-lg:flex-col max-sm:px-0">
      <h2 className="mx-auto mt-5 text-center max-sm:leading-[31px]" data-reveal="">
        {title}
      </h2>
      <div className="relative z-3 mt-12.5">
        <div className="[&.is-dragging]:cursor-grabbing [&.is-dragging]:select-none" data-carousel="">
          <div role="list" className="flex" data-carousel-track="">
            {children}
          </div>
        </div>
        <div className="absolute inset-x-0 top-1/2 flex w-full -translate-y-5 items-center justify-between max-lg:top-auto max-lg:-bottom-10 max-lg:left-[35%] max-lg:w-[30%] max-sm:-bottom-[25px] max-sm:left-1/4 max-sm:w-1/2">
          <button type="button" className={arrow} data-carousel-prev="" aria-label="Vorige">
            <Icon name="arrow" className="flex w-5 flex-none rotate-180 items-center justify-center" />
          </button>
          <button type="button" className={arrow} data-carousel-next="" aria-label="Volgende">
            <Icon name="arrow" className="flex w-5 flex-none items-center justify-center" />
          </button>
        </div>
      </div>
    </div>
  );
}

const TAG =
  'mx-[5px] -skew-x-9 border pt-[5px] pr-19 pb-[7px] pl-[73px] tracking-[.6px] text-cyan uppercase max-sm:pr-[19px] max-sm:pl-4.5';
const TAG_PLACEMENT = {
  /** in the flow, above the photo, overlapping the box's top edge */
  top: 'relative top-[13px] z-2 border-grey-500 bg-page-dark',
  /** centred above the photo, overlapping the box's top edge */
  centered: 'relative -top-[37px] mt-4 border-line bg-surface max-lg:-top-[59px] max-sm:flex',
  /** on the box's top edge, out of the flow */
  edge: 'absolute -top-4.5 z-1 border-grey-500 bg-surface max-sm:-top-4',
};

type SlideProps = {
  /** slide number; shown as "n/total" on the slide's tag */
  n: number;
  total: number;
  tag: keyof typeof TAG_PLACEMENT;
  /** box background: the line pattern behind everything (`box`), drawn over the photo area
      too (`lines`, as an image layer), or none */
  pattern?: 'box' | 'lines';
  /** the photo or video */
  media: ReactNode;
  children: ReactNode;
};

/** One slide of a <Carousel>: a box with a numbered tag, a photo or video, and text */
export function CarouselSlide({ n, total, tag, pattern, media, children }: SlideProps) {
  const counter = (
    <div className="flex items-center">
      <div>{n}</div>
      <div>{`/${total}`}</div>
    </div>
  );
  const label = <div className={cn(TAG, TAG_PLACEMENT[tag])}>{counter}</div>;
  return (
    <div role="listitem" className="mr-8 min-w-[33%] max-lg:min-w-[49%] max-md:mr-2.5 max-md:min-w-full">
      <div className="flex h-full max-lg:w-full max-md:max-w-full max-sm:w-screen">
        <div className="py-[25px] pl-2.5 max-lg:w-full max-lg:px-[5px] max-lg:pb-5 max-sm:pt-0">
          <div
            className={cn(
              'flex size-full flex-col items-center justify-start border border-line bg-surface p-13.5 text-grey-700 max-lg:p-[25px] max-sm:justify-center max-sm:pr-[25px]',
              pattern === 'box'
                ? 'bg-pattern bg-auto bg-top-left max-sm:pb-12.5'
                : 'relative max-sm:my-0 max-sm:ml-[3%] max-sm:w-[94%] max-sm:pb-[45px]',
            )}
          >
            {tag === 'centered' ? <div className="flex w-full justify-center">{label}</div> : label}
            <div className="relative z-1 aspect-video h-auto w-full overflow-hidden max-lg:flex max-lg:h-55 max-lg:items-center max-lg:justify-center max-md:h-[270px] max-sm:h-55 max-sm:min-h-50">
              {media}
            </div>
            <div className={pattern === 'lines' ? 'relative z-1' : undefined}>{children}</div>
            {pattern === 'lines' && PATTERN_LINES}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Photo filling a <CarouselSlide>'s media area */
export const SlidePhoto = ({ src, alt, sizes }: { src: string; alt?: string; sizes: string }) => (
  <Img src={src} alt={alt} className="relative z-0 size-full object-cover max-sm:block" sizes={sizes} />
);
