import type { DaySlide, Edition } from '../lib/content';
import { DaysHeader, Editions, Impressions, Summary, type SummaryItem } from '../components/DaysSections';
import Container from '../components/Container';
import Img from '../components/Img';
import Section from '../components/Section';
import YouTube from '../components/YouTube';

const SUMMARY: SummaryItem[] = [
  {
    title: 'Werkplek',
    image: '/assets/images/66a38a78813db0f2240d9713_CommunityDay-feb-24.webp',
    sizes: '(max-width: 479px) 94vw, (max-width: 767px) 76vw, (max-width: 991px) 78vw, 23vw',
    text: 'Verlaat je gebruikelijke werkplek, breng wat variatie in je werkdag en kom naar ons kantoor in het centrum van Utrecht. Je krijgt koffie, een werkplek, samen met anderen of helemaal alleen (als je dat liever hebt), en als bonus helpen we je (bijna) al je problemen op te lossen.',
  },
  {
    title: 'Inspiratie',
    image: '/assets/images/66acad5228542a0995d8ef19_9.jpg',
    sizes: '(max-width: 479px) 94vw, (max-width: 767px) 76vw, (max-width: 991px) 78vw, 23vw',
    text: 'Aan het einde van de dag houden we een talk door een expert. Dus als je niet de hele dag kunt komen - geen zorgen, je bent welkom voor de talk alleen. De onderwerpen variëren van Generative AI en Functional Programming tot Cybersecurity. Kom en laat je inspireren!',
  },
  {
    title: 'Kruisbestuiving',
    image: '/assets/images/66acac9a4e5fa593d6c51b13_18.jpg',
    sizes: '(max-width: 479px) 94vw, (max-width: 767px) 76vw, (max-width: 991px) 78vw, 24vw',
    text: 'We onderschatten goede gesprekken, toevallige ontmoetingen en serendipiteit nooit: we weten dat de meest briljante ideeën vaak ontstaan bij de koffiemachine of aan de bar. En dat is nog een reden waarom we zo van onze Community Days houden.',
  },
];

type Quote = { photo: string; youtube?: string; text: string; name: string; role: string };

const QUOTES: Quote[] = [
  {
    photo: '/assets/images/66b399ed74076a401485fe63_1694507979324.jpeg',
    youtube: '_x3TibVmAHY',
    text: 'Wat me heel erg aanspreekt in de Community Dag is dat kennisdeling centraal staat. En het kennisniveau bij Flock. is vrij hoog, waar wij wel veel profijt van hebben binnen DHL.',
    name: 'Aard KNOL',
    role: 'Lead Recruiter bij DHL.',
  },
  {
    photo: '/assets/images/66b39b393754be88bead7aec_1683131559028.jpeg',
    text: 'Ik vind het heel prettig om weer even te connecten, problemen te overleggen en soms komt er dan heel snel een oplossing bij waar je zelf als team niet aan had gedacht.',
    name: 'CHIARA VAN VLIET',
    role: 'Data Support bij Wagenparkbeheerders.',
  },
  {
    photo: '/assets/images/66b39df14496d4b274ca0a33_Doeke.png',
    text: 'Flock. biedt een mogelijkheid aan om een keer per maand hier aan het werk te gaan met hen en daar maken we graag gebruik van. Dat vinden we leuk!',
    name: 'DOEKE LEZWIJN',
    role: 'Applicatiespecialist bij Hubble Fleet.',
  },
];

const TEXT = 'relative text-left text-body';

function QuoteItem({ quote: q }: { quote: Quote }) {
  return (
    <div className="flex w-full items-start justify-start max-sm:gap-5">
      <div
        className="relative mr-5 size-[94px] flex-none rounded-full border border-grey-500 p-[5px] max-sm:mr-0 max-sm:mb-2.5"
        data-reveal=""
      >
        <Img src={q.photo} className="size-full rounded-full object-cover" sizes="82px" />
        {q.youtube && (
          // opens the video in a lightbox (src/scripts/modules/lightbox.js)
          <a
            href="#"
            className="absolute -right-[5px] -bottom-[5px] flex size-8 items-center justify-center rounded-full bg-yellow transition-[scale] duration-400 ease-[cubic-bezier(.77,0,.175,1)] hover:scale-130"
            data-lightbox-youtube={q.youtube}
            aria-label="Bekijk de video"
          >
            <img src="/assets/images/66963b9386f5944659908122_play.svg" loading="lazy" alt="" className="w-3" />
          </a>
        )}
      </div>
      <div className="w-full self-center text-center" data-reveal="">
        <p className={TEXT}>{`"${q.text}"`}</p>
        <p className={`${TEXT} mb-0 font-bold uppercase`}>{q.name}</p>
        <div className="flex items-center">
          <img
            src="/assets/images/60e2a82e7616f6b5b273b9f9_small-line.svg"
            loading="lazy"
            alt=""
            className="mr-2.5 mb-[3px] max-sm:hidden"
          />
          <p className={`${TEXT} opacity-50`}>{q.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function CommunityDaysPage({ slides, editions }: { slides: DaySlide[]; editions: Edition[] }) {
  return (
    <>
      <DaysHeader
        raised
        title={
          <>
            Flock.
            <br />
            Community Days
            <br />
          </>
        }
        intro="De kracht van Flock. is de kracht van de Community. Twee keer per jaar nodigen we onze partners, collega's en klanten uit om een dag samen te werken in ons kantoor, om anderen te inspireren en zelf geïnspireerd te raken. "
        video={<YouTube id="HxcXG6r8SBM" title="FLOCK Community Day Film 2024" ratio={0.5617021276595745} />}
      />
      <Summary items={SUMMARY} spaced />
      <Section>
        <Container size="small">
          <h2 className="mt-5 mb-10.5 text-left max-sm:text-[35px]/[31px]" data-reveal="">
            Inspirerende inzichten
          </h2>
          <div className="flex flex-col items-start justify-start gap-12 max-sm:items-center">
            {QUOTES.map((quote) => (
              <QuoteItem key={quote.name} quote={quote} />
            ))}
          </div>
        </Container>
      </Section>
      <Impressions slides={slides} />
      <Editions editions={editions} />
    </>
  );
}
