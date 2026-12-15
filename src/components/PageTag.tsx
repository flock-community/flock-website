import { cn } from '../lib/cn';
import { LABEL } from './BoxTag';

export type PageTagProps = {
  label?: string;
  /** label colour (default cyan) */
  color?: 'green';
  /** darker background */
  dark?: boolean;
  /** extra classes for the strip (placement) */
  className?: string;
  /** coloured links instead of a single label (homepage) */
  links?: { label: string; url: string; color: string }[];
};

/** Small label strip at the top of a page */
export default function PageTag({ tag }: { tag: PageTagProps }) {
  return (
    <div
      className={cn(
        'absolute inset-x-0 top-0 z-20001 mx-auto flex w-1/2 justify-center pt-8 max-lg:z-11 max-lg:pt-[65px] max-md:w-full max-md:flex-col max-md:items-center max-md:pt-20 max-sm:pt-24',
        tag.className,
      )}
    >
      {tag.links ? (
        <div role="list" className="flex items-center">
          {tag.links.map((link) => (
            <div
              key={link.url}
              role="listitem"
              className={`${LABEL} mr-2.5 border-grey-500 bg-surface max-sm:mx-[5px] max-sm:px-2 max-sm:py-[3px] max-sm:text-center max-sm:leading-[14px]`}
            >
              <a
                href={link.url}
                style={{ color: link.color }}
                className="no-underline max-sm:text-[12px] max-sm:break-keep max-sm:whitespace-nowrap"
              >
                {link.label}
              </a>
            </div>
          ))}
        </div>
      ) : (
        <div
          className={cn(
            LABEL,
            'border-line max-sm:pr-[19px] max-sm:pl-4.5',
            tag.color === 'green' ? 'text-green' : 'text-cyan',
            tag.dark ? 'z-1000 bg-page' : 'bg-surface',
          )}
        >
          {tag.label}
        </div>
      )}
    </div>
  );
}
