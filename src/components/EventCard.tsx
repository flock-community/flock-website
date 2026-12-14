import type { Event } from '../lib/content';
import { dmy } from '../lib/format';
import Img from './Img';
import { eventLogoSizes } from '../lib/images';
import Button from './Button';

/** Event card on /events */
export default function EventCard({ item }: { item: Event }) {
  const e = item.data;
  return (
    <div role="listitem" className="event-item animate-in">
      <div className="box-top">
        {e.label && <div className="boxtag-long">{e.label}</div>}
        <div className="boxtag-long yellow">{dmy(e.date)}</div>
      </div>
      <div className="event-homepage">
        <h3>{e.title}</h3>
        <Img src={e.image} className="case-image_home" sizes="(max-width: 767px) 90vw, 740px" />
        <div className="flex-wrapper">
          <p>Hosted by</p>
          <Img src={e.host} className="event-logo" sizes={eventLogoSizes} />
        </div>
        {e.summary && <p className="margin-bottom_m">{e.summary}</p>}
        {e.link && <Button href={e.link} external className="mt-10" label="Meer info" platforms={e.platforms} arrow />}
      </div>
    </div>
  );
}
