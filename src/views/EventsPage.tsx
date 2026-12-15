import type { Event } from '../lib/content';
import Checkboxes from '../components/Checkboxes';
import Container from '../components/Container';
import EventCard from '../components/EventCard';
import Hero, { HeroIntro } from '../components/Hero';
import HeroVideo, { SLOMO_REVERSE } from '../components/HeroVideo';
import Section from '../components/Section';

const CHECKS = [
  'Blijf op de hoogte van de laatste ontwikkelingen',
  'Leer met elkaar en van elkaar',
  'Mooi netwerk van mensen met passie',
];

export default function EventsPage({ events }: { events: Event[] }) {
  return (
    <Section variant="hero">
      <HeroVideo src={SLOMO_REVERSE} />
      <Hero
        title="kennis delen"
        intro={
          <HeroIntro>
            Bij Flock. delen wij graag onze kennis. Daarom organiseren wij regelmatig events waar gelijkgestemden samen
            komen om elkaar te inspireren, van elkaar te leren en gezamenlijk impact te maken. Wees welkom op een van
            onze:
            <br /> <a href="/flock-community-days">Community Days </a>
            <br />
            <a href="/flock-hack-days">Flock. Days</a>
          </HeroIntro>
        }
      />
      <Checkboxes checks={CHECKS} />
      <Container as="article" size="small" overlap>
        <h2 className="mx-auto mt-5 text-center max-sm:leading-[31px]" data-reveal="">
          Aankomende events
        </h2>
        <div role="list" className="flex w-full flex-wrap justify-center">
          {events.map((item) => (
            <EventCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
