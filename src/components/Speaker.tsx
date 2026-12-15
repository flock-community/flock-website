import type { Speaker } from '../lib/content';
import { escapeHtml } from '../lib/format';
import { cn } from '../lib/cn';
import Button, { YOUTUBE_ICON } from './Button';
import Img from './Img';

const PLUS = '/assets/images/668d3bf1a0eb9b71525ad0e9_plus.svg';
/** round yellow button with a plus (rotated: a cross) */
const ROUND =
  'flex size-[34px] cursor-pointer items-center justify-center rounded-full bg-yellow transition-all duration-200 hover:bg-cyan';
const HEADING = 'my-0 text-[24px]/[100%]';

function CloseButton({ className }: { className: string }) {
  return (
    <div
      className={cn(ROUND, 'absolute rotate-45', className)}
      role="button"
      tabIndex={0}
      aria-label="Sluiten"
      data-popup-close=""
    >
      <img src={PLUS} loading="lazy" alt="" className="w-[14px]" />
    </div>
  );
}

/** Speaker card with its pop-up (/netwerk, src/scripts/modules/popups.js). `bio` is the
    rendered markdown body. */
export default function SpeakerCard({ speaker, bio }: { speaker: Speaker; bio: string }) {
  const s = speaker.data;
  // the bio sits next to the name and role, without a wrapper element
  const text = `<h3 class="${HEADING}">${escapeHtml(s.name)}</h3><p>${escapeHtml(s.role)}</p>${bio}`;
  return (
    <div role="listitem" className="w-[24%] max-lg:w-[48%] max-md:w-full">
      <div className="h-full py-[25px] pl-2.5 max-lg:w-full max-lg:px-[5px] max-lg:pb-5 max-sm:pt-0">
        <div className="relative flex size-full flex-col items-center justify-start border border-line bg-surface px-5.5 pt-10.5 pb-5.5 text-center text-grey-700 max-lg:p-[25px] max-md:pb-[15px] max-sm:justify-center max-sm:bg-pattern max-sm:bg-auto max-sm:bg-top-left max-sm:px-2.5">
          <div className="absolute -top-4.5 mx-[5px] -skew-x-9 border border-grey-500 bg-surface pt-[5px] pr-19 pb-[7px] pl-[73px] tracking-[.6px] text-cyan uppercase max-sm:-top-4 max-sm:z-0 max-sm:pr-[19px] max-sm:pl-4.5">
            <div className="flex items-center">
              <div>{s.company}</div>
            </div>
          </div>
          <div
            className={cn(ROUND, 'absolute right-0 bottom-0 z-10 hover:scale-108')}
            role="button"
            tabIndex={0}
            aria-label={`Meer over ${s.name}`}
            aria-haspopup="dialog"
            data-popup-open=""
          >
            <img src={PLUS} loading="lazy" alt="" className="w-[14px]" />
          </div>
          <div
            className="fixed inset-0 z-20001 hidden items-center justify-center overflow-scroll bg-[#0d0e0dbd] [&.is-open]:flex"
            role="dialog"
            aria-modal="true"
            aria-label={s.name}
            data-popup=""
          >
            <div className="relative flex w-4/5 items-stretch justify-center gap-[19px] max-lg:flex-col max-lg:gap-15 max-sm:gap-10">
              <div className="flex min-h-[310px] w-4/5 flex-1 items-start justify-start border border-grey-500 bg-grey-700 p-[29px] max-lg:relative max-lg:min-h-auto max-lg:w-full max-lg:p-6 max-md:flex-col max-sm:px-4 max-sm:pt-4 max-sm:pb-1.5">
                <Img
                  src={s.popupPhoto}
                  className="h-full w-full max-w-[230px] object-cover max-md:h-[250px] max-md:max-w-full max-sm:hidden"
                  sizes="(max-width: 767px) 90vw, 230px"
                />
                <div
                  className="flex w-3/5 flex-1 flex-col justify-start gap-[5px] pl-5 text-left max-md:mt-5 max-md:w-full max-md:pl-0 max-sm:mt-0"
                  dangerouslySetInnerHTML={{ __html: text }}
                />
                <CloseButton className="-top-10 -right-10 hidden max-lg:flex max-sm:-top-4.5 max-sm:-right-4.5" />
              </div>
              <div className="relative flex min-h-70 w-[28%] flex-col items-center border border-line bg-surface px-5.5 pt-10 pb-12 max-lg:min-h-auto max-lg:w-full max-lg:p-6 max-sm:p-4">
                <div className="relative -mt-[59px] -skew-x-9 border border-line bg-surface px-[21px] py-[7px] text-[15px] tracking-[.6px] text-cyan uppercase max-sm:-mt-[31px] max-sm:pr-[19px] max-sm:pl-4.5">
                  Latest talk
                </div>
                <h3 className={`${HEADING} my-5 max-sm:text-[20px]`}>{s.talk}</h3>
                {s.talkImage && (
                  <Img
                    src={s.talkImage}
                    className="h-[150px] w-full max-w-full object-cover max-sm:hidden"
                    sizes="(max-width: 767px) 90vw, (max-width: 991px) 75vw, 27vw"
                  />
                )}
                <div className="absolute inset-x-0 -bottom-5.5 flex w-full justify-center pt-px">
                  <Button href={s.talkUrl} external className="min-h-[45px] self-auto" label="Bekijk talk" arrow>
                    <img src={YOUTUBE_ICON} loading="lazy" alt="" className="relative -bottom-0.5 ml-10 w-[23px]" />
                  </Button>
                </div>
              </div>
              <CloseButton className="-top-[17px] -right-[17px] z-100000 hover:scale-105 max-lg:hidden" />
            </div>
          </div>
          <div className="relative z-1 aspect-[2/3] h-auto w-full overflow-hidden max-lg:flex max-lg:items-center max-lg:justify-center max-md:w-[70%] max-sm:h-55 max-sm:min-h-50">
            <Img
              src={s.photo}
              className="relative z-0 size-full object-cover max-sm:block"
              sizes="(max-width: 479px) 58vw, (max-width: 767px) 57vw, (max-width: 991px) 36vw, 18vw"
            />
          </div>
          <div>
            <h3>{s.name}</h3>
            <p>{s.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
