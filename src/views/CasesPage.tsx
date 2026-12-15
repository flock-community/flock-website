import type { Case } from '../lib/content';
import { CaseItem } from '../components/CaseCards';
import Checkboxes from '../components/Checkboxes';
import Container from '../components/Container';
import Hero, { HeroIntro } from '../components/Hero';
import HeroVideo, { SLOMO_REVERSE } from '../components/HeroVideo';
import Section from '../components/Section';

const CHECKS = ['Frontrunners in technologie', 'altijd het beste resultaat', 'Alle kennis in huis'];

export default function CasesPage({ cases }: { cases: Case[] }) {
  return (
    <Section variant="hero">
      <HeroVideo src={SLOMO_REVERSE} />
      <Hero
        title="Frontrunners"
        intro={
          <HeroIntro>
            Optimale oplossingen voor complexe vraagstukken
            <br />
            &zwj;
            <br />
            React, Vue, Angular, Java, Web Components, Scala, Zio, Springboot, Kotlin
            <br />
            <br /> You name it, we know it!
          </HeroIntro>
        }
      />
      <Checkboxes checks={CHECKS} />
      <Container>
        <h2 className="sr-only">Cases</h2>
        <div role="list" className="flex w-full flex-wrap justify-center">
          {cases.map((item) => (
            <CaseItem key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
