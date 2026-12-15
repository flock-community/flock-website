import type { Case, ClientCase, Organisation, Speaker } from '../lib/content';
import { buttonClass } from '../components/Button';
import { PATTERN_LINES } from '../components/Card';
import Container from '../components/Container';
import { DaysHeader } from '../components/DaysSections';
import { ClientCaseCard, LogoWall } from '../components/Network';
import Section from '../components/Section';
import SpeakerCard from '../components/Speaker';

/** Speakers shown before "Load more" */
const FIRST_SPEAKERS = 4;

type Props = {
  /** speakers with their rendered bio */
  speakers: { speaker: Speaker; bio: string }[];
  /** clients with their featured case and rendered description */
  clientCases: { client: ClientCase; caseItem: Case; description: string }[];
  clients: Organisation[];
  partners: Organisation[];
};

export default function NetwerkPage({ speakers, clientCases, clients, partners }: Props) {
  const speakerCards = speakers.map(({ speaker, bio }) => <SpeakerCard key={speaker.id} speaker={speaker} bio={bio} />);
  return (
    <>
      <DaysHeader
        title="Netwerk"
        intro="Ons netwerk bestaat uit klanten, partners en sprekers die bijeenkomen om kennis te delen, relaties te versterken en samen betere resultaten te behalen."
      />
      <Section variant="light" className="relative max-lg:pb-16">
        <Container>
          <h2 className="mx-auto text-center">Sprekers</h2>
          <div className="mx-auto w-2/5 max-w-125 max-lg:w-4/5">
            <p className="mx-auto text-center">
              Onze sprekers zijn echte experts op hun vakgebied. Regelmatig nodigen wij hen uit om tijdens een Flock.
              Community Day hun kennis te delen. <br />
            </p>
          </div>
          <div
            role="list"
            className="mt-10 flex flex-wrap items-stretch justify-start gap-x-[1%] gap-y-7.5 max-lg:gap-[2%] max-md:gap-5"
            id="speakers"
          >
            {speakerCards.slice(0, FIRST_SPEAKERS)}
          </div>
          {speakerCards.length > FIRST_SPEAKERS && (
            <>
              {/* moved into the list by "Load more" (src/scripts/modules/load-more.js) */}
              <template data-load-more-items="speakers">{speakerCards.slice(FIRST_SPEAKERS)}</template>
              <div role="navigation" aria-label="List" className="flex flex-wrap justify-center">
                <a
                  href="?8d5d7c79_page=2"
                  className={buttonClass('cyan', 'mt-10 mr-2.5 ml-0 border border-transparent max-md:mt-5 max-sm:mt-0')}
                  data-load-more="speakers"
                >
                  Load more
                </a>
              </div>
            </>
          )}
        </Container>
        {PATTERN_LINES}
      </Section>
      {/* hidden on the live site too: shown again by removing `hidden` */}
      <Section className="relative z-0 hidden max-lg:hidden max-lg:flex-col max-sm:hidden">
        <Container>
          <h2 className="mt-5 text-center" data-reveal="">
            Klanten
          </h2>
          <p className="mx-auto text-center">
            Technisch gezien zijn ze onze klanten, maar in werkelijkheid -- een onmisbaar onderdeel van de Flock.
            Community.
            <br />
          </p>
        </Container>
        <Container>
          <div role="list" className="grid w-full grid-cols-2 gap-10 max-lg:gap-5 max-md:grid-cols-1">
            {clientCases.map(({ client, caseItem, description }) => (
              <ClientCaseCard key={client.id} client={client} caseItem={caseItem} description={description} />
            ))}
          </div>
        </Container>
      </Section>
      <Section className="relative max-lg:py-16">
        <Container size="medium" className="max-lg:flex">
          <LogoWall
            logos={clients}
            logosFirst
            title="Klanten"
            text="Flock. werkt samen met klanten als strategisch partner in software engineering. We luisteren, adviseren en vertalen complexe uitdagingen naar duurzame oplossingen. Van architectuur tot implementatie: onze consultants denken mee over de juiste richting, en bouwen die ook."
          />
        </Container>
      </Section>
      <Section variant="light" className="relative z-0 pt-20 max-lg:pt-20 max-lg:pb-16">
        <Container size="medium" className="max-lg:flex">
          <LogoWall
            logos={partners}
            title="Partners"
            text="Met onze partners vormen we een ecosysteem van kennis en expertise. Samen ontwikkelen we visie, delen we best practices en creëren we waardevolle oplossingen voor onze klanten. Onze samenwerking is gebouwd op vertrouwen, vakmanschap en een gedeelde ambitie om te blijven innoveren."
          />
        </Container>
        {PATTERN_LINES}
      </Section>
    </>
  );
}
