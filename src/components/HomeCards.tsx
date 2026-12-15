import type { ReactNode } from 'react';
import type { Case, Post } from '../lib/content';
import { caseUrl } from '../lib/content';
import { eventLogoSizes } from '../lib/images';
import BoxTag from './BoxTag';
import Button, { type Platform } from './Button';
import { CARD, CARD_IMAGE, EVENT_LOGO } from './Card';
import Img from './Img';
import TechIcons from './TechIcons';

const SIZES = '(max-width: 479px) 96vw, (max-width: 767px) 97vw, (max-width: 991px) 98vw, 33vw';
const TEXT = 'relative text-left text-body';
const TITLE = 'self-stretch text-center';

export type FeaturedEvent = {
  title: string;
  image: string;
  host: string;
  text: string;
  link: string;
  platforms: Platform[];
};

/** One of the three cards at the bottom of the home page: a tag above, the content, and a
    button at the bottom. Next to each other the cards have the same height and their buttons
    line up. */
function HomeCard({ tag, button, children }: { tag: string; button: ReactNode; children: ReactNode }) {
  return (
    <div
      role="listitem"
      className="mx-auto -mt-7.5 flex w-full max-w-210 flex-col px-[35px] max-lg:mt-5 max-lg:px-12.5 max-md:px-7.5 max-sm:px-2.5"
      data-reveal=""
    >
      <BoxTag>{tag}</BoxTag>
      <div className={`${CARD} flex-1 px-13.5 pt-9.5 pb-12.5 max-md:px-6 max-md:pt-6 max-sm:pt-4 max-sm:pb-6`}>
        {children}
        <div className="mt-auto self-center pt-6">{button}</div>
      </div>
    </div>
  );
}

/** The three cards at the bottom of the home page */
export function HomeCards({ children }: { children: ReactNode }) {
  return (
    <div role="list" className="grid grid-cols-3 px-15 max-lg:grid-cols-1 max-lg:gap-10 max-lg:px-0">
      {children}
    </div>
  );
}

/** "Event" card (content from the page's front matter) */
export function FeaturedEventCard({ event: e }: { event: FeaturedEvent }) {
  return (
    <HomeCard
      tag="Event"
      button={
        <Button href={e.link} external className="min-h-[45px]" label="Meer info" platforms={e.platforms} arrow />
      }
    >
      <h3 className={TITLE}>{e.title}</h3>
      <Img src={e.image} className={CARD_IMAGE} sizes={SIZES} />
      <div className="flex items-center">
        <p className={TEXT}>Hosted by</p>
        <Img src={e.host} className={EVENT_LOGO} sizes={eventLogoSizes} />
      </div>
      <p className={TEXT}>{e.text}</p>
    </HomeCard>
  );
}

/** "Case" card */
export function FeaturedCaseCard({ item }: { item: Case }) {
  const { title, thumbnail, intro, technologies } = item.data;
  return (
    <HomeCard
      tag="Case"
      button={<Button href={caseUrl(item)} variant="green" className="min-h-[45px]" label="Bekijk deze case" />}
    >
      <h3 className={TITLE}>{title}</h3>
      <Img src={thumbnail} className={CARD_IMAGE} sizes={SIZES} />
      <p className={TEXT}>{intro}</p>
      <h4>Technologieën</h4>
      <TechIcons ids={technologies} className="justify-center self-stretch" />
    </HomeCard>
  );
}

/** "Blog" card: the latest post */
export function LatestPostCard({ post }: { post: Post }) {
  const p = post.data;
  return (
    <HomeCard tag="blog" button={<Button href={p.url} external className="min-h-[45px]" label="Lees verder" arrow />}>
      <h3 className={TITLE}>{p.title}</h3>
      <Img src={p.image} alt={p.imageAlt || p.title} className={CARD_IMAGE} sizes={SIZES} />
      <p className={TEXT}>{p.excerpt}</p>
    </HomeCard>
  );
}
