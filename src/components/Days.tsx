import type { DaySlide as Slide, Edition } from '../lib/content';
import { longDate } from '../lib/format';
import Button from './Button';
import { CarouselSlide, SlidePhoto } from './Carousel';
import { CardTag } from './ContentCard';
import Img from './Img';
import YouTube from './YouTube';

/** Carousel slide: a YouTube video or an image. The "/6" counter is fixed text in the original. */
export function DaySlide({ slide, n }: { slide: Slide; n: number }) {
  const s = slide.data;
  const community = s.series === 'community-days';
  const media = s.youtube ? (
    <YouTube id={s.youtube} title={s.title} ratio={0.5620608899297424} />
  ) : (
    s.image && (
      <SlidePhoto
        src={s.image}
        alt={s.imageAlt || s.title}
        sizes={
          community
            ? '(max-width: 479px) 81vw, (max-width: 767px) 85vw, (max-width: 991px) 40vw, 33vw'
            : '(max-width: 991px) 85vw, 42vw'
        }
      />
    )
  );
  return (
    <CarouselSlide n={n} total={6} tag="edge" pattern={community ? 'lines' : undefined} media={media}>
      <h3>{s.title}</h3>
      <p>{s.text}</p>
    </CarouselSlide>
  );
}

/** Past edition card */
export function EditionCard({ edition }: { edition: Edition }) {
  const e = edition.data;
  return (
    <div role="listitem" className="relative w-1/2 max-md:w-full">
      <div className="flex w-full justify-center">
        <CardTag color="yellow" className="ml-2.5">
          {longDate(e.date)}
        </CardTag>
      </div>
      <div className="flex size-full flex-1 flex-col items-start justify-start border border-line bg-page px-10 pt-10 pb-7.5 text-left max-lg:justify-center max-lg:p-5">
        <h3>{e.title}</h3>
        <div className="mt-[5px] mb-0 flex items-center justify-start gap-2.5 max-md:w-full max-md:flex-wrap max-md:gap-2">
          <p className="mb-0">Hosted by</p>
          {e.hosts.map((host) => (
            <Img key={host} src={host} className="size-[38px] max-md:size-7" sizes="(max-width: 767px) 28px, 38px" />
          ))}
        </div>
        <div className="flex flex-col items-start text-left">
          {e.link && (
            <Button
              href={e.link}
              external
              className="mt-5 self-start max-sm:mx-0"
              label="Meer info"
              platforms={e.platforms}
              arrow
            />
          )}
        </div>
      </div>
    </div>
  );
}
