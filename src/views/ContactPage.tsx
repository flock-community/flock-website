import BoxTag from '../components/BoxTag';
import { buttonClass, ButtonContent } from '../components/Button';
import Container from '../components/Container';
import Hero from '../components/Hero';
import Section from '../components/Section';
import SocialIcons from '../components/SocialIcons';

const BUTTON = 'mr-2.5 mb-2.5 min-h-[45px] self-auto max-sm:mx-0';

export default function ContactPage() {
  return (
    <Section variant="hero">
      <Hero
        title="Drop us a line"
        intro={
          <p>
            Heb je een te gekke opdracht voor ons? <br />
            Ben je benieuwd naar onze Flock. Days en andere events? <br />
            Bel of mail ons gerust.
          </p>
        }
      />
      <Container size="small" overlap>
        <div
          className="relative -mt-10 flex w-full flex-wrap items-end justify-center max-lg:static max-lg:flex-col max-lg:flex-nowrap max-md:items-center max-sm:-mt-5"
          data-reveal=""
        >
          <a href="tel:+31614227453" className={buttonClass('cyan', BUTTON)}>
            <ButtonContent
              label="+31(0)610039982"
              icon={
                <img
                  src="/assets/images/60e43d20abc342cbe0709cc9_tel.svg"
                  loading="lazy"
                  alt=""
                  className="mr-[3px] size-[18px] skew-x-9"
                />
              }
            />
          </a>
          <a href="mailto:info@flock.community" className={buttonClass('yellow', BUTTON)}>
            <ButtonContent
              label="info@flock.community"
              icon={
                <img
                  src="/assets/images/60e43d206048dd6c4e69c3f3_Vector.svg"
                  loading="lazy"
                  alt=""
                  className="mr-[7px] size-4 skew-x-9"
                />
              }
            />
          </a>
          <SocialIcons />
        </div>
        <BoxTag className="relative z-2 mt-5" reveal>
          Adres
        </BoxTag>
        <div
          className="mt-5 flex gap-13.5 border border-grey-800 bg-surface bg-pattern p-13.5 max-lg:items-start max-lg:gap-2.5 max-md:px-6 max-md:pb-6 max-sm:gap-5"
          data-reveal=""
        >
          <address className="flex w-full flex-col items-center text-center not-italic">
            <h2 className="-mt-[23px] mb-0">HQ Flock.</h2>
            <p className="relative mt-4 text-left text-[17px] max-md:text-[14px]">
              Lange Viestraat 2B
              <br />
              3511 BK Utrecht
            </p>
            <a
              href="https://goo.gl/maps/bukP2UK6igHatdxV9"
              target="_blank"
              className="tracking-[.6px] uppercase italic no-underline hover:underline"
            >
              Open in Google Maps
            </a>
          </address>
        </div>
      </Container>
    </Section>
  );
}
