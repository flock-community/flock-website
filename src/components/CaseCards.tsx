import type { Case } from '../lib/content';
import { caseUrl } from '../lib/content';
import Button from './Button';
import ContentCard, { CardColumn, CardThumbnail } from './ContentCard';
import Img from './Img';
import TechIcons from './TechIcons';
import { Tag, TagStrip } from './BoxTag';

/** Case card with its technologies on the top edge ("Andere cases" under a case page,
    featured cases on /werken-bij) */
export function CaseCard({ item, spaced }: { item: Case; spaced?: boolean }) {
  const { title, technologies, thumbnail, color } = item.data;
  return (
    <CardColumn spaced={spaced}>
      <ContentCard
        as="article"
        top={
          <div className="flex w-full flex-wrap justify-center">
            <TechIcons ids={technologies} onEdge />
          </div>
        }
        footer={
          <Button href={caseUrl(item)} color={color} className="min-h-[45px] self-auto" label="Bekijk deze case" />
        }
        className="px-8 py-5 max-sm:px-6"
      >
        <h3 className="mx-auto text-center">{title}</h3>
        <CardThumbnail
          src={thumbnail}
          alt={title}
          sizes={`(max-width: 479px) 80vw, (max-width: 767px) 78vw, (max-width: 991px) ${spaced ? '77vw, 22vw' : '79vw, 24vw'}`}
        />
      </ContentCard>
    </CardColumn>
  );
}

/** Large case card on the /cases overview */
export function CaseItem({ item }: { item: Case }) {
  const { title, technologies, thumbnail, color, summary, intro, ai } = item.data;
  const url = caseUrl(item);
  return (
    <div role="listitem" className="mt-5 mb-10 text-center" data-reveal="">
      <TagStrip>
        <Tag style={color ? { color } : undefined}>Case</Tag>
        {ai && (
          <a href="/ai" className="no-underline">
            <Tag color="yellow">AI</Tag>
          </a>
        )}
      </TagStrip>
      <div className="flex flex-1 gap-13.5 border border-grey-800 bg-surface p-13.5 max-lg:flex-col max-lg:items-start max-lg:gap-2.5 max-md:p-6 max-sm:gap-5">
        {/* square frame on desktop, whatever the length of the text, so every case shows its picture at the same size */}
        <a
          href={url}
          className="relative block aspect-square w-3/5 flex-none self-start max-lg:aspect-auto max-lg:w-full"
        >
          <Img
            src={thumbnail}
            alt={title}
            className="size-full object-cover"
            sizes="(max-width: 767px) 83vw, (max-width: 991px) 75vw, 49vw"
          />
        </a>
        <div className="flex min-w-0 flex-1 flex-col items-start justify-between max-lg:w-full">
          <a href={url} className="inline-block h-full max-w-full no-underline">
            <h3 className="text-left">{title}</h3>
            <p className="relative text-left text-body">{summary || intro}</p>
          </a>
          <div className="mb-6 flex h-full flex-col justify-end max-lg:mb-0">
            <h4>Technologieën</h4>
            <div className="flex w-full flex-wrap justify-center">
              <TechIcons ids={technologies} className="max-sm:mb-5" />
            </div>
          </div>
          <Button
            href={url}
            color={color}
            variant="green"
            className="mt-10 self-start max-sm:mx-0 max-sm:mt-0"
            label="Bekijk deze case"
          />
        </div>
      </div>
    </div>
  );
}
