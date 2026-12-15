import type { Case, ClientCase, Organisation } from '../lib/content';
import { caseUrl } from '../lib/content';
import { escapeHtml } from '../lib/format';
import Button from './Button';
import Img from './Img';

/** Client card with its featured case (/netwerk). `description` is the rendered markdown body. */
export function ClientCaseCard({
  client,
  caseItem,
  description,
}: {
  client: ClientCase;
  caseItem: Case;
  description: string;
}) {
  const c = client.data;
  const url = caseUrl(caseItem);
  return (
    <div role="listitem" className="mb-10 max-lg:mb-5 max-md:w-full">
      <div className="mt-5 -mb-10 flex items-center justify-center">
        <Img src={c.logo} className="absolute z-1 max-h-[50px] w-33 object-contain max-lg:w-25" sizes="211px" />
        <div className="h-20 w-50 -skew-x-9 border border-grey-500 bg-surface max-lg:w-40" />
      </div>
      <div className="border border-grey-500 bg-page-dark px-13.5 py-12 max-lg:px-5 max-lg:pb-5">
        <div
          className="border-b border-grey-500 pb-6"
          dangerouslySetInnerHTML={{ __html: `<h3>${escapeHtml(c.name)}</h3>${description}` }}
        />
        <div className="flex flex-1 items-center justify-start pt-6 max-lg:flex-col max-lg:items-start max-md:flex-row max-md:gap-5">
          <div className="mx-auto size-[130px] max-lg:ml-0 max-lg:self-start max-sm:size-20">
            <Img src={c.caseImage} className="size-full object-cover" sizes="(max-width: 767px) 90vw, 50vw" />
          </div>
          <div className="flex w-2/5 flex-1 flex-col items-start justify-between pl-9 max-lg:w-full max-lg:pt-5 max-lg:pl-0 max-md:pt-0">
            <p>Case</p>
            <a href={url} className="inline-block h-full max-w-full no-underline">
              <h4 className="my-0">{caseItem.data.title}</h4>
            </a>
            <Button href={url} className="mt-3 self-auto max-sm:mr-10 max-sm:ml-0" label="Bekijk deze case" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Logo on the client / partner walls: a white circle */
export function LogoItem({ org }: { org: Organisation }) {
  const o = org.data;
  const circle = 'flex aspect-square w-full items-center justify-center rounded-full bg-white';
  return (
    <div role="listitem" className={circle}>
      <a href={o.url} className={`${circle} max-w-full`}>
        <Img
          src={o.logo}
          alt={o.name}
          className={`max-h-20 w-[70%] ${o.kind === 'client' ? 'object-cover' : ''}`}
          sizes="(max-width: 479px) 17vw, (max-width: 767px) 18vw, (max-width: 991px) 9vw, 8vw"
        />
      </a>
    </div>
  );
}

/** A logo wall next to a title and text; `logosFirst` puts the logos on the left */
export function LogoWall({
  title,
  text,
  logos,
  logosFirst,
}: {
  title: string;
  text: string;
  logos: Organisation[];
  logosFirst?: boolean;
}) {
  const wall = (
    <div className="w-1/2 max-md:w-full">
      <div role="list" className="grid w-full grid-cols-3 gap-10 max-lg:gap-5 max-md:gap-10">
        {logos.map((org) => (
          <LogoItem key={org.id} org={org} />
        ))}
      </div>
    </div>
  );
  return (
    <div className="flex items-center justify-between max-md:flex-col max-md:gap-5">
      {logosFirst && wall}
      <div className="w-2/5 max-md:w-full">
        <h2>{title}</h2>
        <p>
          {text}
          <br />
        </p>
      </div>
      {!logosFirst && wall}
    </div>
  );
}
