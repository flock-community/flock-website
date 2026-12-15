import type { Case, Organisation, Person, Post, Video } from '../lib/content';
import Button, { type ButtonVariant } from '../components/Button';
import Container, { containerClass } from '../components/Container';
import ContentCard, { CARD_ROW, CardThumbnail } from '../components/ContentCard';
import { HeroTitle } from '../components/Hero';
import HeroVideo, { SLOMO_REVERSE } from '../components/HeroVideo';
import {
  FeaturedCaseCard,
  FeaturedEventCard,
  HomeCards,
  LatestPostCard,
  type FeaturedEvent,
} from '../components/HomeCards';
import Img from '../components/Img';
import { AI_RESULTS } from '../data/aiResults';
import Section, { SectionTitle } from '../components/Section';
import Team from '../components/Team';
import VideoCard from '../components/VideoCard';

export type Quote = { text: string; source: string; author: Person; role: string };

type Props = {
  team: Person[];
  clients: Organisation[];
  video: Video;
  quote: Quote;
  event: FeaturedEvent;
  featuredCase: Case;
  latestPost: Post;
};

type Pillar = {
  tag: string;
  tagColor: 'green' | 'yellow' | 'cyan';
  title: string;
  image: string;
  text: React.ReactNode;
  href: string;
  button: string;
  buttonVariant: ButtonVariant;
};

const PILLARS: Pillar[] = [
  {
    tag: 'Software engineering',
    tagColor: 'green',
    title: 'de beste consultants',
    image: '/assets/images/67054efed4a642937dfa8bcd_22.png',
    text: 'Onze consultants zijn ook ervaren engineers. Super slim, enthousiast en uitstekend in communicatie - en wie zegt dat perfectie niet bestaat?',
    href: '/over-ons',
    button: 'Over Flock.',
    buttonVariant: 'green',
  },
  {
    tag: 'Community',
    tagColor: 'yellow',
    title: 'unieke community ',
    image: '/assets/images/670550ab9ff0f3caaf3a44e9_Elisabeth Van Lent Photography - Flock Community-36.jpg',
    text: 'Flock. software engineering consultants, klanten en partners vormen samen de Flock. Community: een ecosysteem waar de wildste ideeën werkelijkheid worden.',
    href: '/events',
    button: 'Onze events',
    buttonVariant: 'yellow',
  },
  {
    tag: 'Klanten',
    tagColor: 'cyan',
    title: 'echt betrokken ',
    image: '/assets/images/670550e1b4d36ab8f4b11b6f_Elisabeth Van Lent Photography - Flock Community-27.jpg',
    text: (
      <>
        Ons doel is niet <em>meer</em>, maar <em>beter</em>: in nauwe samenwerking met onze klanten bedenken wij altijd
        de optimale oplossingen. We gaan samen voor het beste resultaat.
      </>
    ),
    href: '/cases',
    button: 'Onze cases',
    buttonVariant: 'cyan',
  },
];
// the first column takes what the other two leave
const PILLAR_COLUMN = [
  'flex-1 max-sm:w-full max-sm:flex-none',
  'w-[33%] flex-none max-lg:w-full',
  'w-[33%] flex-none max-lg:w-full',
];

const LINE = (
  <img src="/assets/images/60e2a666df8a0c1bfc443430_line.svg" loading="lazy" alt="" className="flex w-full" />
);

/** Client logos; rendered twice so the marquee loops seamlessly */
function ClientLogos({ clients }: { clients: Organisation[] }) {
  return (
    <div role="list" className="flex h-30 w-[117vw] text-[0px] max-sm:w-[250vw]">
      {clients.map((org) => (
        <div
          key={org.id}
          role="listitem"
          className="mx-2.5 flex flex-1 items-center justify-center max-md:px-5 max-sm:relative"
        >
          <Img
            src={org.data.logo}
            className="w-56 max-lg:w-40 max-md:w-50 max-sm:w-[250px]"
            sizes="(max-width: 991px) 110px, 12vw"
          />
        </div>
      ))}
    </div>
  );
}

/** "AI bij Flock": the three AI results and a link to /ai */
function AiBlock() {
  return (
    <Section className="relative mt-20 block bg-[#000] max-lg:mt-12 max-lg:block max-lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-30 -bottom-50 size-125 rounded-full bg-yellow max-md:hidden"
      />
      <Container size="medium" className="grid grid-cols-2 items-center gap-12 max-lg:grid-cols-1">
        <div>
          <p className="mb-0 text-[13px] font-bold tracking-[2px] text-yellow uppercase">AI bij Flock</p>
          <h2 className="mt-3 text-left text-[44px]/[110%] max-lg:text-[36px] max-sm:text-[28px]">
            Wat AI niet kan, doen wij wel. En wat AI wel kan,{' '}
            <span className="text-yellow">brengen we naar productie.</span>
          </h2>
          <p className="max-w-130 text-body">
            Met ons eigen platform Aigentic.io automatiseren we bedrijfsprocessen, gemeten op je eigen data. Drie
            klanten gingen je voor.
          </p>
          <Button href="/ai" label="Zo werken we" variant="yellow" arrow className="mt-8 w-fit max-sm:mx-0" />
        </div>
        <div role="list" className="relative flex flex-col gap-3">
          {AI_RESULTS.map((item) => (
            <div role="listitem" key={item.client} className="flex items-center gap-6 bg-white px-6 py-5 text-black">
              <span className="w-28 flex-none font-display text-[36px] max-sm:w-20 max-sm:text-[26px]">
                {item.number}
              </span>
              <span>
                <strong className="block">{item.client}</strong>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default function HomePage({ team, clients, video, quote, event, featuredCase, latestPost }: Props) {
  return (
    <>
      <header className="relative flex overflow-hidden bg-[#000] px-[25px] pt-45 pb-40 max-lg:pt-52.5 max-lg:pb-35 max-md:pt-50 max-md:pb-25 max-sm:pt-56.5 max-sm:pb-16">
        <HeroVideo src={SLOMO_REVERSE} />
        <div className={containerClass('wide', false, '-mt-19.5 text-left max-md:-mt-15.5')}>
          <HeroTitle className="[--rise-from:40px] motion-safe:animate-rise-in">
            Fly HigH <br />
            with The Flock.
            <br />
          </HeroTitle>
          <Team team={team} className="motion-safe:animate-rise-in" />
          <div className="-mt-12 flex flex-col items-center max-lg:pt-12.5">
            <p className="mt-5 mb-7.5 max-w-125 text-center text-[17px] max-lg:mb-2.5 motion-safe:animate-rise-in-slow">
              Wat AI niet kan, doen wij wel: luisteren, echt begrijpen, adviseren. Wij zijn een community van software
              engineering consultants. We bouwen niet alleen - wij denken mee over strategie, architectuur en
              implementatie. Flock.: elkaar inspireren, risico’s durven nemen en samen steeds (nog) beter worden.
            </p>
            <Button href="/over-ons" label="Meer over Flock" className="mt-10 motion-safe:animate-rise-in-slow" />
          </div>
        </div>
      </header>
      <Section variant="light" className="block bg-pattern bg-auto max-lg:block">
        <Container>
          <SectionTitle>Dit is Flock.</SectionTitle>
          <div role="list" className={CARD_ROW}>
            {PILLARS.map((p, i) => (
              <div key={p.tag} role="listitem" className={`flex flex-col items-start ${PILLAR_COLUMN[i]}`}>
                <ContentCard
                  tag={p.tag}
                  tagColor={p.tagColor}
                  dark
                  className="justify-start"
                  footer={
                    <Button
                      href={p.href}
                      variant={p.buttonVariant}
                      className="min-h-[45px] self-auto"
                      label={p.button}
                    />
                  }
                >
                  {/* content stays at the top; titles keep two lines so photos and text line up */}
                  <h3 className="mx-auto min-h-[2lh] text-center max-lg:min-h-0">{p.title}</h3>
                  <CardThumbnail src={p.image} alt="" sizes="(max-width: 991px) 80vw, 24vw" />
                  <p className="relative mx-auto text-left text-body">
                    {p.text}
                    <br />
                  </p>
                </ContentCard>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      {/* hidden below 992px, as on the old site (where a float squeezed it to zero width) */}
      <div className="mt-32.5 overflow-hidden py-[25px] max-lg:hidden">
        <div
          className="mt-2 flex w-[1000vw] items-center bg-yellow py-5 [--marquee-distance:-100vw] motion-safe:animate-marquee"
          data-marquee=""
        >
          <ClientLogos clients={clients} />
          <ClientLogos clients={clients} />
        </div>
      </div>
      <AiBlock />
      <Section variant="flush">
        <Container overlap>
          <SectionTitle>What&#x27;s Happening @ Flock.</SectionTitle>
          <p className="mx-auto mt-5 mb-[25px] text-left text-[17px] max-sm:text-[16px]/[31px]" data-reveal="">
            <a
              href="https://www.linkedin.com/company/flockcommunity/?viewAsMember=true"
              target="_blank"
              className="flex justify-center"
            >
              Volg onze nieuwe updates
            </a>
          </p>
        </Container>
        {LINE}
        <Container>
          <Container size="small" overlap>
            {/* two flex levels: the card's h-full then includes its top margin (as before) */}
            <div className="flex w-full flex-wrap justify-center">
              <div className="flex w-full flex-wrap">
                <VideoCard video={video} alwaysDescription />
              </div>
            </div>
          </Container>
        </Container>
      </Section>
      <Section variant="flush">
        {LINE}
        <Container>
          <div
            className="mx-auto mt-5 flex justify-center rounded-[17px] bg-[url(/assets/images/63dd2997dd65ed64d9f10cfd_FLOCK-kleurensessie-2023-27.webp)] bg-cover bg-position-[20%_35%] px-[25px] py-[75px] text-center max-sm:flex-col max-sm:items-center"
            data-reveal=""
          >
            <div
              className="mt-5 mr-5 size-41 flex-none rounded-full border border-grey-500 p-[5px] max-sm:mr-0 max-sm:mb-2.5"
              data-reveal=""
            >
              <Img src={quote.author.data.photo} className="size-full rounded-full object-cover" sizes="152px" />
            </div>
            <div className="mt-5 self-center" data-reveal="">
              <p className="relative max-w-95 text-left font-display text-body leading-[31px]">{quote.text}</p>
              <p className="relative mb-0 text-left text-body font-bold tracking-[.6px] uppercase">{quote.source}</p>
              <div className="flex items-center">
                <img
                  src="/assets/images/60e2a82e7616f6b5b273b9f9_small-line.svg"
                  loading="lazy"
                  alt=""
                  className="mr-2.5 mb-[3px] max-sm:hidden"
                />
                <p className="relative text-left text-body">{`${quote.author.data.name} - ${quote.role}`}</p>
              </div>
            </div>
          </div>
        </Container>
        {LINE}
      </Section>
      <Section>
        <HomeCards>
          <FeaturedEventCard event={event} />
          <FeaturedCaseCard item={featuredCase} />
          <LatestPostCard post={latestPost} />
        </HomeCards>
      </Section>
    </>
  );
}
