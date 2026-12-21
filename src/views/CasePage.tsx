import type { Case } from '../lib/content';
import { CaseCard } from '../components/CaseCards';
import Container from '../components/Container';
import { HeroIntro } from '../components/Hero';
import HeroVideo from '../components/HeroVideo';
import Img from '../components/Img';
import Section, { SectionTitle } from '../components/Section';
import TechIcons from '../components/TechIcons';

/** A case page; `body` is the rendered markdown, `others` the "Andere cases" */
export default function CasePage({ item, body, others }: { item: Case; body: string; others: Case[] }) {
  const c = item.data;
  return (
    <>
      <Section variant="hero">
        <HeroVideo src={c.video} />
        <Container size="small">
          <h1 className="mt-5 text-center max-sm:leading-[31px]" data-reveal="">
            {c.title}
          </h1>
          {c.subtitle && (
            <p
              className="mt-0 mb-5 text-center font-display text-[25px]/[1.2] text-fg uppercase max-sm:text-[20px]"
              data-reveal=""
            >
              {c.subtitle}
            </p>
          )}
          <div className="mx-auto mb-12.5 flex flex-col items-center text-center">
            <HeroIntro>{c.intro}</HeroIntro>
          </div>
        </Container>
        <Container className="max-lg:px-0">
          <div className="flex w-full flex-wrap justify-center">
            <TechIcons ids={c.technologies} onEdge className="mt-5" reveal />
          </div>
          <article className="mx-auto flex w-full max-w-210 flex-1 flex-col items-center border border-grey-800 bg-page-dark p-12.5 max-lg:flex-nowrap max-lg:justify-start max-md:px-5 max-sm:px-[25px] max-sm:pb-[25px]">
            <Img
              src={c.background}
              className="z-1 w-full max-w-none object-cover max-lg:inline-block"
              sizes="(max-width: 479px) 79vw, (max-width: 767px) 84vw, (max-width: 991px) 76vw, 738px"
            />
            <div className="richtext mt-5 text-center" data-reveal="" dangerouslySetInnerHTML={{ __html: body }} />
          </article>
        </Container>
      </Section>
      <Section className="pt-0 max-lg:pt-0 max-sm:pt-0">
        <Container>
          <SectionTitle>Andere cases</SectionTitle>
          <div role="list" className="relative flex w-full flex-wrap max-lg:static max-lg:justify-center">
            {others.map((other) => (
              <CaseCard key={other.id} item={other} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
