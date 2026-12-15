import type { GallerySlide as Slide } from '../lib/content';
import { CarouselSlide, SlidePhoto } from './Carousel';

const SIZES = '(max-width: 479px) 87vw, (max-width: 767px) 85vw, (max-width: 991px) 40vw, 32vw';

/** Gallery slide with title and text (/werken-bij) */
export function GallerySlide({ slide, n, total }: { slide: Slide; n: number; total: number }) {
  const s = slide.data;
  return (
    <CarouselSlide
      n={n}
      total={total}
      tag="top"
      pattern="box"
      media={<SlidePhoto src={s.image} alt={s.imageAlt || s.title} sizes={SIZES} />}
    >
      <h3>{s.title}</h3>
      <p>{s.text}</p>
    </CarouselSlide>
  );
}

/** Gallery slide with a centered counter (/over-ons) */
export function GalleryCountSlide({ slide, n, total }: { slide: Slide; n: number; total: number }) {
  const s = slide.data;
  return (
    <CarouselSlide n={n} total={total} tag="centered" media={<SlidePhoto src={s.image} sizes={SIZES} />}>
      <h3>{s.title}</h3>
      <p className="text-[17px]">{s.text}</p>
    </CarouselSlide>
  );
}
