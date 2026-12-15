import type { Person } from '../lib/content';
import { cn } from '../lib/cn';
import Img from './Img';

/** Team member face; hovering shows the name, popping in with an elastic scale */
export function TeamMember({ person }: { person: Person }) {
  return (
    <div className="group relative mx-2.5 size-[10vw] min-h-30 min-w-30 flex-none rounded-full border border-grey-500 p-[5px] max-lg:mx-[5px] max-lg:mb-2.5 max-lg:size-[90px] max-lg:min-h-auto max-lg:min-w-auto">
      <Img
        src={person.data.photo}
        alt={person.data.name}
        className="size-full rounded-full object-cover"
        sizes="(min-width: 1920px) 180px, 152px"
      />
      <div className="absolute inset-0 z-9 hidden scale-0 items-center justify-center transition-[scale,display] transition-discrete duration-300 ease-[cubic-bezier(.55,.085,.68,.53)] group-hover:flex group-hover:scale-100 group-hover:duration-1000 group-hover:ease-out-elastic group-hover:starting:scale-70">
        <div className="z-2 inline-block min-w-[11vw] -rotate-17 -skew-x-15 border border-grey-500 bg-black px-[21px] py-3 text-center text-[15px]/[15px] tracking-[.6px] text-yellow uppercase max-lg:hidden">
          {person.data.name}
        </div>
      </div>
    </div>
  );
}

/** Team faces in an arc: the whole team, shuffled client-side and 7 kept (modules/team.js) */
export default function Team({ team, className }: { team: Person[]; className?: string }) {
  return (
    <div
      className={cn(
        'relative -bottom-12.5 mt-10 flex w-full justify-center pt-[75px] max-lg:-bottom-[25px] max-lg:mt-0 max-lg:pt-0 max-sm:z-3',
        className,
      )}
    >
      <div className="mt-2.5 mb-5 flex">
        <div
          role="list"
          className="flex max-lg:w-full max-lg:max-w-[470px] max-lg:flex-wrap max-lg:justify-center max-sm:content-start"
          data-team-shuffle="7"
        >
          {team.map((person) => (
            <div
              key={person.id}
              role="listitem"
              className="min-[1024px]:nth-2:-mt-15 min-[1024px]:nth-3:-mt-30 min-[1024px]:nth-4:-mt-42.5 min-[1024px]:nth-5:-mt-30 min-[1024px]:nth-6:-mt-15"
            >
              <TeamMember person={person} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
