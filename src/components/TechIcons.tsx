import tech from '../data/tech.json';
import Img from './Img';
import { cn } from '../lib/cn';

const lookup = (id: string) => (tech as Record<string, { name: string; icon: string }>)[id] ?? { name: id, icon: '' };

type Props = {
  ids: string[];
  /** classes of the list (placement) */
  className?: string;
  /** use the technology name as alt text */
  named?: boolean;
  /** centred, overlapping the top edge of the box below */
  onEdge?: boolean;
  /** fade in when scrolled into view */
  reveal?: boolean;
};

/** Row of technology logos in skewed boxes */
export default function TechIcons({ ids, className, named = true, onEdge, reveal }: Props) {
  return (
    <div
      role="list"
      data-reveal={reveal ? '' : undefined}
      className={cn('flex flex-wrap', onEdge && 'relative -bottom-[31px] justify-center pl-[5px]', className)}
    >
      {ids.map((id) => (
        <div
          key={id}
          role="listitem"
          className="relative mr-2.5 mb-2.5 flex -skew-x-9 items-center justify-center self-center border border-line bg-surface py-[9px] pr-4 pl-4.5 text-green transition-colors duration-200 max-lg:justify-start max-sm:px-2 max-sm:pt-2 max-sm:pb-[7px]"
        >
          <Img
            src={lookup(id).icon}
            alt={named ? lookup(id).name : ''}
            className="relative z-2 block size-[30px] flex-none skew-x-9 self-center object-cover max-lg:flex"
            sizes="30px"
          />
        </div>
      ))}
    </div>
  );
}
