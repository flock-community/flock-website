import type { Event } from '../lib/content';
import { dmy } from '../lib/format';
import Img from './Img';
import { eventLogoSizes } from '../lib/images';
import Button from './Button';
import { Tag, TagStrip } from './BoxTag';
import { CARD, CARD_IMAGE, EVENT_LOGO } from './Card';

/** Event card on /events */
export default function EventCard({ item }: { item: Event }) {
  const e = item.data;
  return (
    <div role="listitem" className="mt-5 mb-10 text-center" data-reveal="">
      <TagStrip>
        {e.label && <Tag>{e.label}</Tag>}
        <Tag color="yellow">{dmy(e.date)}</Tag>
      </TagStrip>
      <div
        className={`${CARD} mx-auto h-full w-192 flex-1 px-13.5 pt-9.5 pb-0 max-lg:w-175 max-md:w-125 max-md:px-6 max-md:pt-6 max-sm:h-auto max-sm:w-full max-sm:pt-4 max-sm:pb-6`}
      >
        <h3>{e.title}</h3>
        <Img src={e.image} className={CARD_IMAGE} sizes="(max-width: 767px) 90vw, 740px" />
        <div className="flex items-center">
          <p className="relative text-left text-body">Hosted by</p>
          <Img src={e.host} className={EVENT_LOGO} sizes={eventLogoSizes} />
        </div>
        {e.summary && <p className="relative mb-[25px] text-left text-body">{e.summary}</p>}
        {e.link && <Button href={e.link} external className="mt-10" label="Meer info" platforms={e.platforms} arrow />}
      </div>
    </div>
  );
}
