import type { Case, GallerySlide as Slide, Person } from '../lib/content';
import Button from '../components/Button';
import CallToAction from '../components/CallToAction';
import Carousel from '../components/Carousel';
import { CaseCard } from '../components/CaseCards';
import Container from '../components/Container';
import { GallerySlide } from '../components/Gallery';
import Hero from '../components/Hero';
import Icon from '../components/Icon';
import Section from '../components/Section';
import Team from '../components/Team';
import YouTube from '../components/YouTube';

type Props = {
  team: Person[];
  gallery: Slide[];
  featuredCases: Case[];
};

export default function WerkenBijPage({ team, gallery, featuredCases }: Props) {
  return (
    <>
      <section className="relative block overflow-hidden bg-[#000] px-10 pt-50 pb-[55px] max-sm:px-6 max-sm:pb-0">
        <Hero title="join flock." />
        <Container>
          <YouTube
            id="vNFqJgd9Igc"
            title="FLOCK JAAROVERZICHT 2022 | REWIND"
            ratio={0.5617021276595745}
            className="mx-auto mt-5 w-4/5"
            playIcon={
              <span className="absolute top-1/2 left-1/2 -translate-1/2">
                <Icon
                  name="play"
                  className="flex size-25 items-center justify-center rounded-full bg-yellow py-8 pr-8 pl-[37px] text-black max-sm:hidden"
                />
                <Icon name="play-round" className="hidden size-10 text-black max-sm:block" />
              </span>
            }
          />
        </Container>
        <h2
          className="mt-16 text-center text-[70px]/[100px] font-normal max-lg:text-[50px]/[100%] max-sm:text-[47px]"
          data-reveal=""
        >
          wij zijn op zoek naar
        </h2>
        <Container className="mt-20.5 max-w-[1276px] max-lg:mt-12.5">
          <article
            className="flex flex-col items-center border border-line bg-surface bg-pattern bg-auto bg-top-left px-5 pb-[67px] max-lg:px-7.5 max-lg:pb-12.5 max-sm:px-[21px] max-sm:pb-[21px]"
            data-reveal=""
          >
            <h3 className="-mt-6 -skew-x-9 border border-line bg-page-dark px-[75px] py-2 text-center text-[25px] text-cyan max-sm:px-4 max-sm:text-[18px]">
              Enthousiaste engineers
            </h3>
            <p className="relative mt-8 text-left text-body">
              Wil jij je technisch en persoonlijk blijven ontwikkelen? Jezelf uitdagen en samen met gelijkgestemden elke
              dag een beetje beter worden? Dan is Flock. de werkgever voor jou! Wij zijn een community van
              gepassioneerde software engineers die elkaar naar grotere hoogten brengen. Kennis delen en elkaar
              inspireren staat centraal bij Flock.
              <br />
              <br />
              Elke twee weken organiseren we de Flock. Dag, waar we samenwerken aan innovatieve projecten. Op deze dag
              delen toonaangevende tech leads en software architecten uit de markt hun kennis. We houden het niet voor
              onszelf: we delen graag met elkaar en met engineers buiten Flock. op een meetup of door middel van een
              blogpost. Werk je op de Flock. dag aan een project en heb je meer tijd nodig, dan kun je een hack week
              inplannen. Dit betekent samen met een collega een week werken aan een opensource project of een talk
              voorbereiden voor een conferentie.
              <br />
              <br />
              Regelmatig bezoeken we conferenties of we trekken onszelf terug op een mooie locatie om een aantal dagen
              met elkaar te hacken. En omdat we van gezelligheid houden staan Flock. borrels bekend als dé plek om de
              beste engineers te ontmoeten onder het genot van een drankje of meer (meestal meer).
              <br />
              <br />
              Vanuit ons kantoor in Utrecht werken we aan opdrachten en projecten voor onze klanten. Flock. engineers
              tonen lef en werken samen met de klant aan de juiste technische oplossing. We staan bij onze klanten
              bekend dat we de leiding nemen en met creatieve oplossingen komen voor complexe vraagstukken. Het is dan
              ook geen verrassing dat meerdere klanten expliciet naar Flock. engineers vragen. Wij maken het verschil op
              de IT-planeet.
              <br />
              <br />
              Bij Flock. hebben we altijd plek voor gepassioneerde software engineers. De meeste engineers zijn full
              stack en hebben een specialisme in front-end, backend of test automation. Ben jij een software engineer en
              wil jij je snel ontwikkelen en het verschil maken, kom gerust langs voor een kop koffie en ga weer naar
              huis met een te gekke Flock. zonnebril op.
            </p>
            <Button href="/contact" label="Neem contact op" className="mt-10" />
          </article>
        </Container>
        <Team team={team} className="z-2 mt-30 mb-[25px]" />
        <Container size="small">
          <CallToAction title="Fly Higher with us?" text="Ben jij toe aan de volgende stap in je carrière?">
            <Button href="/contact" label="Neem contact op" />
          </CallToAction>
        </Container>
      </section>
      <Carousel title="Deel jij dezelfde passie?">
        {gallery.map((slide, i) => (
          <GallerySlide key={slide.id} slide={slide} n={i + 1} total={gallery.length} />
        ))}
      </Carousel>
      <Section>
        <Container>
          <h2 className="mt-5" data-reveal="">
            Uitgelichte cases
          </h2>
          <div role="list" className="relative flex w-full flex-wrap max-lg:static max-lg:justify-center">
            {featuredCases.map((item) => (
              <CaseCard key={item.id} item={item} spaced />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
