import type { ReactNode } from 'react';
import type { GallerySlide as Slide } from '../lib/content';
import { cn } from '../lib/cn';
import Carousel from '../components/Carousel';
import Container, { containerClass } from '../components/Container';
import { GalleryCountSlide } from '../components/Gallery';
import { HeroTitle } from '../components/Hero';
import HeroVideo, { SLOMO_REVERSE } from '../components/HeroVideo';
import Img from '../components/Img';
import Section from '../components/Section';
import YouTube from '../components/YouTube';

const CORE_VALUES = [
  {
    title: 'Lef',
    text: 'Omdat wij de juiste mix van kennis en karakter hebben, durven we (bijna) alles aan. Wij denken altijd mee, nemen initiatief en leiding waar nodig.',
  },
  {
    title: 'Samen',
    text: 'Het doel van een community is om elkaars ideeën te versterken en elkaar te helpen groeien. Samen maakt Flock. Community een wereld van verschil op de IT-planeet. ',
  },
  {
    title: 'Inspireren',
    text: 'Wij inspireren elkaar en worden graag door anderen geïnspireerd. Meet-ups, trainingen, conferenties, hack-weken en dagen zijn bij Flock. de norm. ',
  },
  {
    title: 'Vertrouwen',
    text: "Wij werken op basis van vertrouwen tussen collega's, klanten en partners. Geen dikke contracten en voorwaarden. Met de goede intentie samenwerken. Keep it simple!",
  },
];

const GROUP_PHOTOS = [
  '/assets/images/69144289953bc11464884567_flock-samengestelde_groepsfoto-laag_1 (1).jpg',
  '/assets/images/69144299fdaaadc70aa8755e_flock-samengestelde_groepsfoto-laag_2 (1).jpg',
];

const TEXT = 'relative text-left text-body';
const TITLE = 'mt-5 flex flex-col items-start self-start';
const IMAGE_SIZES = '(max-width: 991px) 85vw, 42vw';

/** A photo next to a titled text, in a dark box. `textFirst`: text left, photo right (the
    photo still comes first on small screens). */
function Feature({
  image,
  title,
  textFirst,
  children,
}: {
  image: string;
  title: ReactNode;
  textFirst?: boolean;
  children: ReactNode;
}) {
  const photo = (
    <div
      className={cn(
        'flex w-1/2 flex-none flex-col items-start max-lg:w-full max-sm:mb-[25px]',
        textFirst && 'mt-5 max-lg:-order-1 max-sm:mt-0',
      )}
      data-reveal={textFirst ? '' : undefined}
    >
      <div className="my-5 w-full overflow-hidden max-sm:my-0" data-reveal="">
        <Img src={image} className="relative z-0 size-full object-cover max-sm:block" sizes={IMAGE_SIZES} />
      </div>
    </div>
  );
  return (
    <div className="flex h-full w-full flex-1 flex-col items-start border border-grey-800 bg-page p-13.5 max-lg:h-auto max-lg:p-[25px]">
      <div className="relative flex w-full flex-wrap items-center justify-center max-lg:static max-lg:flex-col max-lg:flex-nowrap max-lg:items-stretch max-sm:self-center max-sm:text-left">
        {!textFirst && photo}
        <div
          className={cn(
            'flex w-1/2 flex-none flex-col items-start max-lg:w-full',
            textFirst ? 'mx-auto pr-12.5 text-center max-md:pr-0' : 'pl-10 max-lg:pl-0',
          )}
        >
          <h2
            className={cn(
              TITLE,
              'text-center text-fg max-lg:pl-0 max-lg:text-[4vw] max-sm:my-0 max-sm:text-[7vw] [&_span]:text-cyan',
            )}
            data-reveal=""
          >
            {title}
          </h2>
          <div className="mt-5" data-reveal="">
            {children}
          </div>
        </div>
        {textFirst && photo}
      </div>
    </div>
  );
}

const CENTER_TITLE = 'mt-5 mb-10.5 text-center max-sm:text-[35px]/[31px]';

export default function OverOnsPage({ gallery }: { gallery: Slide[] }) {
  return (
    <>
      <header className="relative flex overflow-hidden bg-[#000] px-[25px] pt-45 pb-[55px] max-lg:pt-52.5 max-md:pt-50 max-sm:pt-56.5">
        <div className={containerClass('wide', false, '-mt-19.5 text-left max-md:-mt-15.5')}>
          <div className="mx-auto mt-5 mb-12.5 flex flex-col items-center text-center max-lg:mb-5" data-reveal="">
            <HeroTitle>Flock of birds</HeroTitle>
            <p className={`${TEXT} mb-5 max-w-125`}>
              We zijn Flock. – een community van software engineering consultants met kennis, passie en visie. Wij
              bouwen niet alleen: we begrijpen, adviseren en ontwerpen. Onze ambitie? Echte vooruitgang in de IT-markt,
              door techniek te koppelen aan inzicht en strategie.{' '}
            </p>
          </div>
        </div>
      </header>
      <div>
        <HeroVideo src={SLOMO_REVERSE} />
        {GROUP_PHOTOS.map((src) => (
          <Img
            key={src}
            src={src}
            alt="Flock teamfoto"
            className="relative block w-screen"
            sizes="(max-width: 1600px) 100vw, 1600px"
          />
        ))}
      </div>
      <Section>
        <Container size="medium">
          <div className="relative flex w-full flex-wrap max-lg:static max-lg:justify-center max-sm:flex-wrap-reverse">
            <div className="mx-auto flex w-1/2 flex-none flex-col items-start justify-center pr-12.5 text-center max-lg:w-full max-md:pr-0 max-sm:self-center max-sm:text-left">
              <div className="mt-5" data-reveal="">
                <h2
                  className={`${TITLE} text-left text-yellow max-lg:pl-0 max-lg:text-[5vw] max-sm:my-0`}
                  data-reveal=""
                >
                  Onze missie
                </h2>
                <p className={TEXT}>
                  Durven, elkaar inspireren, samen steeds beter worden – dit is ons credo. Daarom zijn onze klanten, net
                  zoals onze briljante software engineering consultants, een essentieel deel van de Flock. Community. De
                  juiste mensen, kennis en motivatie bij elkaar – dat maakt een wereld van verschil.{' '}
                </p>
                <p className={TEXT}>&zwj;</p>
              </div>
            </div>
            <div className="mt-5 flex w-1/2 flex-none flex-col items-start max-lg:w-full" data-reveal="">
              <div className="my-5 w-full overflow-hidden max-sm:mt-0" data-reveal="">
                <YouTube
                  id="_I1hOz7sFmw"
                  title="HOE FLOCK IS ONTSTAAN - DE KEY ACHTER EEN GEZOND BEDRIJF"
                  ratio={0.5617021276595745}
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>
      <Section variant="light">
        <Container>
          <h2 className={CENTER_TITLE} data-reveal="">
            Wat wij doen
          </h2>
          <Feature
            image="/assets/images/6706c77362dcd2f8195b2723_Elisabeth Van Lent Photography - Flock Community-98.jpg"
            title={
              <>
                Superslimme
                <br />
                <span>engineers</span>
              </>
            }
          >
            <p className={TEXT}>
              Drive, talent en kennis zijn bij Flock. de basisingrediënten. Wij zijn ervan overtuigd dat werken{' '}
              <strong>
                <em>met</em>
              </strong>{' '}
              en niet{' '}
              <strong>
                <em>voor</em>
              </strong>{' '}
              de klant leidt tot de beste resultaten. Iedereen in ons team beschikt over excellente communicatieve
              vaardigheden. Deze combinatie maakt onze software engineering consultants onmisbaar bij complexe en
              uitdagende projecten.
            </p>
          </Feature>
        </Container>
      </Section>
      <Section variant="light" className="py-0 max-lg:py-0 max-sm:py-0">
        <Container>
          <Feature
            image="/assets/images/6706c7d326e229534b55db53_Elisabeth Van Lent Photography - Flock Community-79.jpg"
            title={
              <>
                unieke<span>Community</span>
              </>
            }
            textFirst
          >
            <p className={TEXT}>
              Onze community bestaat uit software engineering consultants, klanten en andere professionals die zich
              verbonden voelen met Flock.
            </p>
            <p className={TEXT}>
              Elke twee weken komen we samen om kennis te delen, elkaar uit te dagen en te inspireren.
            </p>
            <p className={TEXT}>
              Dat zijn de — inmiddels befaamde — Flock. Dagen: de events waarop je de kracht van een hechte community
              écht ervaart.
            </p>
            <p className={TEXT}>&zwj;</p>
          </Feature>
        </Container>
      </Section>
      <Section variant="light">
        <Container>
          <Feature
            image="/assets/images/6706c8a4ec248d88d2959464_CommunityDay-feb-57.jpg"
            title={
              <>
                Innovatieve <span>projecten</span>
              </>
            }
          >
            <p className={TEXT}>
              Op het gebied van software engineering hebben wij alle expertise in huis – zo kun je bij ons terecht voor
              de meest complexe vraagstukken, van een mobile app tot het ontwikkelen van een volledige IT omgeving. Wij
              helpen onze klanten maximale &quot;business value&quot; te creëren door middel van software engineering.
              We zijn onderdeel van jouw team, wij nemen leiding in jouw project of fungeren als consultants – wat er
              voor jouw situatie nodig is.
            </p>
          </Feature>
        </Container>
      </Section>
      <Section>
        <Container size="small">
          <h2 className={CENTER_TITLE} data-reveal="">
            Kernwaarden
          </h2>
          <div role="list" className="flex w-full flex-wrap justify-center max-lg:items-stretch max-lg:justify-between">
            {CORE_VALUES.map((value) => (
              <div
                key={value.title}
                role="listitem"
                className="mt-5 mb-[35px] flex w-1/2 flex-initial flex-col items-center pr-[35px] text-center max-lg:w-[48%] max-lg:pr-0 max-md:w-full"
                data-reveal=""
              >
                <div className="flex w-full flex-col flex-wrap items-center justify-center border border-line bg-surface pt-3 pb-[5px]">
                  <h3 className="z-990 mx-auto mb-5 text-center text-[#fcde00]">{value.title}</h3>
                </div>
                <div className="relative block h-full overflow-hidden bg-page-dark">
                  <div className="h-full border-x border-b border-line bg-surface px-12.5 py-[25px] max-lg:px-[25px]">
                    <p className={`${TEXT} mx-auto`}>{value.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <Carousel title="Achter de schermen">
        {gallery.map((slide, i) => (
          <GalleryCountSlide key={slide.id} slide={slide} n={i + 1} total={gallery.length} />
        ))}
      </Carousel>
    </>
  );
}
