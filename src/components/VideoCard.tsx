import type { Video } from '../lib/content';
import { dmy } from '../lib/format';
import ContentCard, { CardTag } from './ContentCard';
import YouTube from './YouTube';

/** Video article (/flock-tv and the homepage) */
export default function VideoCard({ video, alwaysDescription }: { video: Video; alwaysDescription?: boolean }) {
  const v = video.data;
  return (
    <ContentCard
      as="article"
      tag={dmy(v.date)}
      moreTags={
        v.duration && (
          <CardTag color="yellow" className="ml-2.5">
            {v.duration}
          </CardTag>
        )
      }
    >
      <div className="mx-auto pb-4">
        <h3 className="mx-auto text-center">{v.title}</h3>
      </div>
      <div className="flex w-full flex-wrap justify-center">
        <YouTube id={v.youtube} title={v.title} />
      </div>
      <div className="mx-auto -mb-2.5 pt-8 text-center">
        {(alwaysDescription || v.description) && (
          <p className="relative mx-auto text-left text-body">{v.description}</p>
        )}
      </div>
    </ContentCard>
  );
}
