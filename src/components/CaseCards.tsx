import type { Case } from '../lib/content';
import { caseUrl } from '../lib/content';
import Button from './Button';
import Img from './Img';
import TechIcons from './TechIcons';
import { Tag, TagStrip } from './BoxTag';

/** Compact case card ("Andere cases" under a case page) */
export function CaseCard({ item }: { item: Case }) {
  const { title, technologies, thumbnail, color } = item.data;
  return (
    <div role="listitem" className="flexbox-child _33">
      <div className="content animate-in">
        <div className="div-block-3">
          <div className="_100-width wf-justify-center">
            <TechIcons ids={technologies} className="techno-case-top-icons" named={false} />
          </div>
        </div>
        <div className="case-small">
          <h3 className="text-centered">{title}</h3>
          <div className="thumbnail-image_parent-small">
            <Img src={thumbnail} alt={title} className="image_cover" sizes="(max-width: 479px) 80vw, (max-width: 767px) 78vw, (max-width: 991px) 79vw, 24vw" />
          </div>
        </div>
        <div className="box_button-footer"><Button href={caseUrl(item)} color={color} className="min-h-[45px] self-auto" label="Bekijk deze case" /></div>
      </div>
    </div>
  );
}

/** Featured case card (/werken-bij) */
export function FeaturedCase({ item }: { item: Case }) {
  const { title, technologies, thumbnail, color } = item.data;
  return (
    <div role="listitem" className="flexbox-child _33 more-padding">
      <article className="content animate-in">
        <div className="div-block-3">
          <div className="_100-width wf-justify-center">
            <TechIcons ids={technologies} className="techno-case-top-icons" />
          </div>
        </div>
        <div className="case-small">
          <h3 className="text-centered">{title}</h3>
          <div className="thumbnail-image_parent-small">
            <Img src={thumbnail} alt={title} className="image_cover" sizes="(max-width: 479px) 80vw, (max-width: 767px) 78vw, (max-width: 991px) 77vw, 22vw" />
          </div>
        </div>
        <div className="box_button-footer"><Button href={caseUrl(item)} color={color} className="min-h-[45px] self-auto" label="Bekijk deze case" /></div>
      </article>
    </div>
  );
}

/** Large case card on the /cases overview */
export function CaseItem({ item }: { item: Case }) {
  const { title, technologies, thumbnail, color, summary, intro } = item.data;
  const url = caseUrl(item);
  return (
    <div role="listitem" className="mt-5 mb-10 text-center" data-reveal="">
      <TagStrip><Tag style={color ? { color } : undefined}>Case</Tag></TagStrip>
      <div className="flex flex-1 gap-13.5 border border-grey-800 bg-surface p-13.5 max-lg:flex-col max-lg:items-start max-lg:gap-2.5 max-md:p-6 max-sm:gap-5">
        <a href={url} className="relative inline-block max-w-full">
          <Img src={thumbnail} alt={title} className="size-full max-w-185 object-cover" sizes="(max-width: 767px) 83vw, (max-width: 991px) 75vw, 49vw" />
        </a>
        <div className="flex w-2/5 flex-col items-start justify-between max-lg:w-full">
          <a href={url} className="inline-block h-full max-w-full no-underline"><h3 className="text-left">{title}</h3><p className="relative text-left text-body">{summary || intro}</p></a>
          <div className="mb-6 flex h-full flex-col justify-end max-lg:mb-0">
            <h4>Technologieën</h4>
            <div className="flex w-full flex-wrap justify-center">
              <TechIcons ids={technologies} className="max-sm:mb-5" />
            </div>
          </div>
          <Button href={url} color={color} variant="green" className="mt-10 self-start max-sm:mx-0 max-sm:mt-0" label="Bekijk deze case" />
        </div>
      </div>
    </div>
  );
}
