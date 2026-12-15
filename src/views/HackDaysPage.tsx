import type { DaySlide, Edition } from '../lib/content';
import Button, { YOUTUBE_ICON } from '../components/Button';
import { DaysHeader, Editions, Impressions, Summary, type SummaryItem } from '../components/DaysSections';
import Container from '../components/Container';
import { CARD_ROW, CardTag } from '../components/ContentCard';
import Img from '../components/Img';
import Section from '../components/Section';
import YouTube from '../components/YouTube';

const LINKEDIN_ICON = '/assets/images/613235e03bfb63e46ec2e04d_linkedin.svg';
/** small logo after a button label */
const ICON = 'relative -bottom-0.5 ml-10 w-[23px]';

const SUMMARY: SummaryItem[] = [
  {
    title: 'Samenwerken',
    image: '/assets/images/63dd234cc2e60b07132007c6_FLOCK-kleurensessie-2023-27.jpg',
    sizes: '(max-width: 991px) 80vw, 18vw',
    text: ' Kennis is een van de weinige dingen die groeit wanneer je het deelt - daarom staat samenwerken bij ons centraal. We brengen problemen in waar onze klanten mee worstelen. We brainstormen over de oplossingen. We proberen de nieuwste AI uit of bedenken een andere aanpak. ',
  },
  {
    title: 'Persoonlijke ontwikkeling',
    image: '/assets/images/66b51ace08afa1e90a7e1d09_Beach.png',
    sizes: '(max-width: 991px) 80vw, 18vw',
    text: 'We houden er niet van om stil te zitten. In ons vakgebied is dat geen goed idee - als je je vaardigheden niet ontwikkelt, zal de technologie je vroeg of laat te slim af zijn. Daarom zijn alle engineers bij Flock. altijd enthousiast om te leren en nieuwe dingen te ontdekken.',
  },
  {
    title: 'Focus',
    image: '/assets/images/66b0ba723dcc2fdb453b0378_13.jpg',
    sizes: '(max-width: 991px) 80vw, 18vw',
    text: 'Eén Flock.er en een laptop kunnen wonderen verrichten. Maar wat dacht je van een paar? Onze aanpak is maximale focus - daarom komen we twee dagen achter elkaar samen en zetten al onze inspanningen in om echte problemen op te lossen.',
  },
];

// the first column takes what the other two leave
const COLUMNS = [
  'flex-1 max-sm:w-full max-sm:flex-none',
  'w-[33%] flex-none max-lg:w-full',
  'w-[33%] flex-none max-lg:w-full',
];

function ProjectCard({
  tag,
  title,
  media,
  button,
  column,
}: {
  tag: string;
  title: string;
  media: React.ReactNode;
  button: React.ReactNode;
  column: number;
}) {
  return (
    <div className={`flex flex-col items-start ${COLUMNS[column]}`}>
      <div
        className="mt-5 flex size-full flex-col flex-wrap items-start p-2.5 text-center max-lg:justify-center max-sm:p-0"
        data-reveal=""
      >
        <div className="flex w-full justify-center">
          <CardTag>{tag}</CardTag>
        </div>
        <div className="flex size-full flex-1 flex-col items-start justify-between border border-line bg-page px-10 pt-6 pb-12 max-sm:px-6 max-sm:pb-10">
          <h3 className="mx-auto text-center">{title}</h3>
          <div className="relative flex h-55 w-full items-center justify-center max-lg:h-auto max-md:h-55 max-sm:h-auto">
            {media}
          </div>
        </div>
        <div className="-mt-[21px] flex w-full justify-center pt-px">{button}</div>
      </div>
    </div>
  );
}

const PHOTO = 'relative z-0 size-full object-cover max-sm:block';
const MORE = 'min-h-[45px] self-auto';

export default function HackDaysPage({ slides, editions }: { slides: DaySlide[]; editions: Edition[] }) {
  return (
    <>
      <DaysHeader
        title={
          <>
            Flock. Days
            <br />
          </>
        }
        intro={`Elke twee weken komen we een dag samen om te doen wat we het liefste doen: hacken, hacken en nog meer hacken. Het is "fun for fun's sake", maar we leren ook veel en lossen daadwerkelijke problemen op.`}
      />
      <Summary items={SUMMARY} />
      <Section>
        <Container>
          <h2 className="mt-5 text-center" data-reveal="">
            Hack days.
            <br />
            Projecten
          </h2>
          <div className={CARD_ROW}>
            <ProjectCard
              column={0}
              tag="Blog"
              title="Separating IAM from Business Logic with Ory"
              media={
                <Img
                  src="/assets/images/66b4f0825b65ffede7b47239_Ory.png"
                  alt=""
                  className={PHOTO}
                  sizes="(max-width: 991px) 80vw, 22vw"
                />
              }
              button={
                <Button
                  href="https://medium.com/flock-community/a-case-study-on-separating-iam-from-business-logic-with-ory-6ecbe3626069"
                  external
                  className={MORE}
                  label="Lees verder"
                  arrow
                >
                  <img src={LINKEDIN_ICON} loading="lazy" alt="" className={ICON} />
                </Button>
              }
            />
            <ProjectCard
              column={1}
              tag="Case"
              title="WIRESPEC - THE ALTERNATIVE TO OPEN API SPECS"
              media={
                <Img
                  src="/assets/images/66b4eef6e38f1db9587e14d2_WIRESPEC.png"
                  alt=""
                  className={PHOTO}
                  sizes="(max-width: 991px) 80vw, 22vw"
                />
              }
              button={
                <Button href="/cases/wirespec" external className={MORE} label="Lees verder" arrow>
                  <img src={LINKEDIN_ICON} loading="lazy" alt="" className={ICON} />
                </Button>
              }
            />
            <ProjectCard
              column={2}
              tag="Video"
              title="Hack-Days 2023"
              media={<YouTube id="_x3TibVmAHY" title="WELCOME TO OUR FLOCK-MEETUPS!" ratio={0.5617021276595745} />}
              button={
                <Button
                  href="https://www.youtube.com/watch?v=_x3TibVmAHY"
                  external
                  className={MORE}
                  label="KIJK verder"
                  arrow
                >
                  <img src={YOUTUBE_ICON} loading="lazy" alt="" className={ICON} />
                </Button>
              }
            />
          </div>
        </Container>
      </Section>
      <Impressions slides={slides} />
      <Editions editions={editions} />
    </>
  );
}
