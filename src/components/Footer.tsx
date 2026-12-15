import type { ReactNode } from 'react';
import navigation from '../data/navigation.json';
import SocialIcons from './SocialIcons';
import Img from './Img';

const MARQUEE_REPEAT = 29;
const CONTAINER = 'relative mx-auto w-full max-w-[1600px] px-[50px] max-lg:max-w-none max-lg:px-5 max-md:px-0';

function Column({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`mt-5 flex flex-col items-start px-[25px] py-[50px] text-center max-lg:w-full max-lg:items-center max-lg:pb-0 max-sm:items-center ${className}`}
      data-reveal=""
    >
      {children}
    </div>
  );
}

const Title = ({ children }: { children: ReactNode }) => (
  <div className="mb-2.5 text-left font-display text-[25px]/[31px] tracking-[.6px] text-fg uppercase max-sm:text-center max-sm:text-[20px]">
    {children}
  </div>
);

const LINK = 'mb-[5px] text-[15px] tracking-[.6px] italic no-underline';

/** Site footer; `path` is the clean URL of the current page, `contactEmail` replaces Maureen's
    own address in the contact block (the AI page uses aigentic@) */
export default function Footer({
  path,
  contactEmail = 'maureen.vander.sluis@flock.community',
}: {
  path: string;
  contactEmail?: string;
}) {
  return (
    <footer className="mt-20 overflow-hidden pt-10 uppercase max-lg:mt-16 max-lg:inline-block max-lg:w-full max-sm:mt-0">
      <img
        src="/assets/images/60e2a6b1efdd50847360dace_line2.svg"
        loading="lazy"
        alt=""
        className="relative -bottom-[29px] w-[120vw] rotate-4"
      />
      <div className="scale-105 rotate-[4.7deg] overflow-hidden py-[25px]">
        <div className={`z-2 ${CONTAINER}`}>
          <div className="mx-auto mt-2 flex max-w-[90vw] flex-wrap justify-center py-2.5 text-center" data-reveal="">
            {navigation.footer.map((item) => (
              <a
                key={item.url}
                href={item.url}
                className="mx-2.5 text-[15px] tracking-[1px] text-fg italic no-underline hover:text-green aria-[current=page]:text-cyan max-sm:my-2.5"
                aria-current={item.url === path ? 'page' : undefined}
              >
                {item.title}
              </a>
            ))}
            <a
              href="https://www.aigentic.io"
              rel="noopener"
              target="_blank"
              className="mx-2.5 text-[15px] tracking-[1px] text-fg italic no-underline hover:text-green max-sm:my-2.5"
            >
              Voor developers: aigentic.io ↗
            </a>
          </div>
        </div>
        {[
          'mt-2 flex bg-surface py-5 max-lg:py-0 max-sm:hidden motion-safe:animate-marquee',
          'hidden bg-page-dark py-5 max-lg:py-0 max-sm:flex motion-safe:animate-marquee-fast',
        ].map((variant) => (
          <div
            key={variant}
            className={`w-[1000vw] items-center [--marquee-distance:-150vw] ${variant}`}
            data-marquee=""
          >
            {Array.from({ length: MARQUEE_REPEAT }, (_, i) => (
              <div
                key={i}
                className="mr-10 font-display text-[65px]/[82px] whitespace-nowrap text-yellow uppercase max-lg:text-[40px]"
              >
                Join Flock.{' '}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className={`overflow-hidden uppercase max-lg:mt-16 max-lg:inline-block max-sm:mt-0 ${CONTAINER}`}>
        <div className="mx-auto flex pt-10 pb-[25px] max-lg:flex-col max-lg:flex-wrap max-lg:items-center">
          <Column className="w-1/2 max-sm:pt-0">
            <div className="flex items-center max-lg:items-start max-sm:flex-col max-sm:items-center">
              <div className="mr-5 size-[164px] flex-none rounded-full border border-grey-500 p-[5px] max-sm:mr-0 max-sm:mb-2.5">
                <Img
                  src="/assets/images/60e6b1f72ced6d57182ae332_60e5bd8fd2822a5c6f9735a2_flock-brandshoot-20210702_206.jpeg"
                  className="size-full rounded-full object-cover"
                  sizes="152px"
                />
              </div>
              <div className="flex flex-col items-start max-sm:items-center">
                <Title>
                  Meer weten?
                  <br />
                  Ik sta voor je klaar!
                </Title>
                <div className="flex flex-wrap items-center max-sm:justify-center max-sm:text-center">
                  <p className="relative mr-2.5 mb-0 text-left text-[17px] font-bold tracking-[.6px] uppercase max-md:text-[14px]">
                    Maureen van der Sluis
                  </p>
                  <img
                    src="/assets/images/60e2a82e7616f6b5b273b9f9_small-line.svg"
                    loading="lazy"
                    alt=""
                    className="mr-2.5 mb-[3px] max-sm:hidden"
                  />
                  <p className="relative mb-[5px] text-left text-[17px] max-md:text-[14px]">Founder Flock.</p>
                </div>
                <a href={`mailto:${contactEmail}`} className={LINK}>
                  {contactEmail}
                </a>
                <a href="tel:+31610039982" className={LINK}>
                  06 100 399 82
                </a>
              </div>
            </div>
          </Column>
          <Column className="w-1/5 max-sm:pt-8">
            <Title>HQ Flock.</Title>
            <p className="relative text-left text-[17px] max-md:text-[14px]">
              Lange Viestraat 2B
              <br />
              3511 BK Utrecht
            </p>
            <a href="https://goo.gl/maps/bukP2UK6igHatdxV9" target="_blank" className={LINK}>
              Open in Google Maps
            </a>
          </Column>
          <Column className="w-[30%] max-md:w-3/5 max-sm:w-full max-sm:pt-8">
            <Title>Volg ons</Title>
            <SocialIcons />
          </Column>
        </div>
      </div>
    </footer>
  );
}
