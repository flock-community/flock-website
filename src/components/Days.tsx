import type { DaySlide as Slide, Edition } from '../lib/content';
import { longDate } from '../lib/format';
import Button from './Button';
import { CarouselSlide, SlidePhoto } from './Carousel';
import Img from './Img';
import YouTube from './YouTube';

/** Carousel slide: a YouTube video or an image. The "/6" counter is fixed text in the original. */
export function DaySlide({ slide, n }: { slide: Slide; n: number }) {
  const s = slide.data;
  const community = s.series === 'community-days';
  const media = s.youtube
    ? <YouTube id={s.youtube} title={s.title} ratio={0.5620608899297424} />
    : s.image && <SlidePhoto src={s.image} alt={s.imageAlt || s.title} sizes={community ? '(max-width: 479px) 81vw, (max-width: 767px) 85vw, (max-width: 991px) 40vw, 33vw' : '(max-width: 991px) 85vw, 42vw'} />;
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
    <div role="listitem" className="event-half">
      <div className="box_tag-top">
        <div className="tag yellow length">{longDate(e.date)}</div>
      </div>
      <div className="box box-dark comdays-box-lastedition">
        <h3>{e.title}</h3>
        <div className="edition_hosted-wrap no-marg">
          <p className="hosted-by-txt">Hosted by</p>
          {e.hosts.map((host) => <Img key={host} src={host} className="hosted-by_img" sizes="(max-width: 767px) 28px, 38px" />)}
        </div>
        <div className="edition-txt-wrap left">
          {e.link && <Button href={e.link} external className="mt-5 self-start max-sm:mx-0" label="Meer info" platforms={e.platforms} arrow />}
        </div>
      </div>
    </div>
  );
}
