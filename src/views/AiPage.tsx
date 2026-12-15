import type { ReactNode } from 'react';
import Button from '../components/Button';
import Container from '../components/Container';
import Img from '../components/Img';
import Section from '../components/Section';
import { AI_CONTACT_EMAIL, AI_RESULTS, type AiResult } from '../data/aiResults';
import { cn } from '../lib/cn';

const MAIL = `mailto:${AI_CONTACT_EMAIL}?subject=${encodeURIComponent('Kennismaking AI')}`;
const MAUREEN_PHOTO =
  '/assets/images/60e6b1f72ced6d57182ae332_60e5bd8fd2822a5c6f9735a2_flock-brandshoot-20210702_206.jpeg';

const STEPS = [
  {
    duration: '1–2 weken',
    title: 'Workshop',
    result: 'Een proceskaart en succescriteria, samen met je mensen gemaakt.',
  },
  { duration: '4–8 weken', title: 'Proof of concept', result: 'Een gemeten resultaat op je eigen data.' },
  { duration: '2–6 maanden', title: 'Live', result: 'De automatisering live in je proces.' },
  { duration: 'Doorlopend', title: 'Verbeteren', result: 'Grip op kwaliteit en kosten.' },
];

const PLATFORM = [
  { title: 'Alles vastgelegd', text: 'Input, output en kosten van elke taak.' },
  { title: 'Correcties tellen', text: 'Correcties van mensen worden de maatstaf.' },
  { title: 'Nauwkeurigheid zichtbaar', text: 'Hoe vaak de automatisering goed zit, en waar het misgaat.' },
  { title: 'Veilig wijzigen', text: 'Elke nieuwe versie wordt eerst vergeleken met de huidige.' },
];

const PROCESSES = ['Facturen', 'Offertes', 'Declaraties', 'Classificatie'];

/** Small uppercase line above a section title */
function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('mb-0 text-[13px] font-bold tracking-[2px] text-yellow uppercase', className)}>{children}</p>;
}

/** Section title: left aligned, the site's display font */
function Title({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={cn('mt-3 max-w-200 text-left text-[44px]/[110%] max-lg:text-[36px] max-sm:text-[28px]', className)}>
      {children}
    </h2>
  );
}

/** The yellow circle of the flyer and LinkedIn carousel, as a background shape */
function Circle({ className }: { className: string }) {
  return <div aria-hidden="true" className={cn('pointer-events-none absolute rounded-full bg-yellow', className)} />;
}

function ResultCard({ item }: { item: AiResult }) {
  return (
    <div role="listitem" className="flex flex-col border border-line bg-surface p-8 max-sm:p-6" data-reveal="">
      <div className="flex h-14 items-center">
        {item.logo ? (
          <Img src={item.logo} alt={item.client} className="h-14 w-28 rounded-sm bg-white object-cover" sizes="112px" />
        ) : (
          <p className="mb-0 font-display text-[22px] tracking-[.6px] text-white uppercase">{item.client}</p>
        )}
      </div>
      <p className="mt-6 mb-0 text-[13px] font-bold tracking-[2px] text-fg/70 uppercase">{item.topic}</p>
      <p className="mt-2 mb-0 font-display text-[64px]/[100%] text-yellow max-sm:text-[52px]">{item.number}</p>
      <h3 className="mt-3 text-[20px]/[130%] tracking-normal normal-case">
        {item.label}
        {item.footnote && '*'}
      </h3>
      <div className="my-5 h-1 w-10 bg-yellow" />
      <p className="text-body">
        <strong>Probleem:</strong> {item.problem}
      </p>
      <p className="text-body">
        <strong>Resultaat:</strong> {item.result}
      </p>
      {item.note && <p className="text-[13px] text-fg/70">{item.note}</p>}
      {item.href && (
        <a href={item.href} className="mt-auto border-t border-line pt-5 font-bold">
          Bekijk de case →
        </a>
      )}
    </div>
  );
}

export default function AiPage() {
  return (
    <>
      {/* 1 Hero */}
      <Section variant="hero" className="relative block bg-[#000] pb-30 max-lg:block max-lg:pb-20 max-sm:pb-16">
        {/* circle and title both scale with the window, so the title never runs into the circle */}
        <Circle className="-top-[16vw] -right-[10vw] size-[40vw] max-lg:-top-30 max-lg:-right-20 max-lg:size-60" />
        <Container size="medium">
          <p className="inline-block -skew-x-9 bg-yellow px-4 py-1.5 text-[13px] font-bold tracking-[2px] text-black uppercase">
            Flock with Aigentic.io
          </p>
          <h1 className="relative max-w-[min(800px,55vw)] text-[64px]/[105%] max-lg:max-w-none max-lg:text-[48px] max-sm:text-[34px]">
            Je AI-pilot werkt. Maar draait hij al <span className="text-yellow">in productie?</span>
          </h1>
          <p className="relative max-w-150 text-[18px] max-md:text-[16px]">
            {/* phones get the short intro: "… in je bedrijfsproces, gemeten op je eigen data." */}
            Wij brengen AI van pilot naar productie in je bedrijfsproces
            <span className="max-md:hidden">
              . Eerst brengen we samen met je mensen het proces in kaart, daarna bouwen we op ons eigen platform
              Aigentic.io. Zo zie je snel wat het oplevert
            </span>
            , gemeten op je eigen data.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={MAIL} label="Plan een kennismaking" variant="yellow" className="self-start max-sm:mx-0" />
            <Button href="#resultaten" label="Bekijk de resultaten" className="self-start max-sm:mx-0" />
          </div>
        </Container>
      </Section>

      {/* 2 Resultaten */}
      <Section id="resultaten" className="block max-lg:block max-lg:py-16">
        <Container size="medium">
          <Eyebrow>Uit de praktijk</Eyebrow>
          <Title>Niet alleen een AI-pilot. Bij Flock krijg je resultaat.</Title>
          <p className="max-w-150 text-body">
            Drie projecten die we bouwden met ons eigen platform Aigentic.io, en die nu in productie draaien.
          </p>
          <div role="list" className="mt-10 grid grid-cols-3 gap-6 max-lg:grid-cols-1">
            {AI_RESULTS.map((item) => (
              <ResultCard key={item.client} item={item} />
            ))}
          </div>
          <p className="mt-4 text-[13px] text-fg/70">* Cijfers voor alle klanten op hetzelfde systeem.</p>
        </Container>
      </Section>

      {/* 3 Zo werken we */}
      <Section className="block bg-surface max-lg:block max-lg:py-16">
        <Container size="medium">
          <Eyebrow>Zo werken we</Eyebrow>
          <Title>Van whiteboard naar productie, in vier stappen.</Title>
          {/* one grid for all steps (arrows in row 1, "Je krijgt" in row 2), so every arrow and box has the height of the tallest */}
          <div role="list" className="mt-10 grid grid-cols-4 gap-2 max-md:flex max-md:flex-col max-md:gap-0">
            {STEPS.map((step, i) => (
              <div
                role="listitem"
                key={step.title}
                className="row-span-2 grid grid-rows-subgrid gap-2 max-md:flex max-md:gap-4 max-md:border-b max-md:border-line max-md:py-5"
              >
                <span className="hidden size-8 flex-none items-center justify-center rounded-full bg-yellow font-bold text-black max-md:flex">
                  {i + 1}
                </span>
                <div className="row-span-2 grid grid-rows-subgrid gap-2 max-md:flex max-md:flex-col max-md:gap-1">
                  {/* an arrow on desktop, a plain heading in the list on phones */}
                  <div
                    className={cn(
                      'flex flex-col justify-center px-5 py-4 pr-10 max-md:bg-transparent max-md:p-0 max-md:[clip-path:none]',
                      i === 0
                        ? 'bg-yellow text-black [clip-path:polygon(0_0,90%_0,100%_50%,90%_100%,0_100%)]'
                        : 'bg-page pl-8 text-white [clip-path:polygon(0_0,90%_0,100%_50%,90%_100%,0_100%,6%_50%)]',
                    )}
                  >
                    <p className="mb-0 text-[12px] font-bold tracking-[2px] text-inherit uppercase max-md:text-fg/70">
                      {step.duration}
                    </p>
                    <h3 className="my-0 text-[20px] text-inherit max-md:text-white">{step.title}</h3>
                  </div>
                  <div className="h-full border border-line bg-page p-5 max-md:border-0 max-md:bg-transparent max-md:p-0">
                    <p className="mb-1 text-[12px] font-bold tracking-[2px] text-fg/70 uppercase max-md:hidden">
                      Je krijgt
                    </p>
                    <p className="mb-0 text-body">{step.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 border-2 border-yellow p-5 text-body">
            <strong>Na de proof of concept beslis jij</strong>, op basis van cijfers, niet op gevoel.
          </p>
        </Container>
      </Section>

      {/* 4 Platform */}
      <Section className="relative block bg-[#000] max-lg:block max-lg:py-16">
        <Circle className="-bottom-40 -left-40 size-100 max-md:hidden" />
        <Container size="medium">
          <Eyebrow>Ons platform</Eyebrow>
          <Title>Waarom we deze cijfers kunnen laten zien: Aigentic.io</Title>
          <div
            role="list"
            className="mt-10 ml-[20%] grid grid-cols-4 gap-6 max-lg:ml-0 max-lg:grid-cols-2 max-sm:grid-cols-1"
          >
            {PLATFORM.map((item) => (
              <div role="listitem" key={item.title} className="border-t-4 border-yellow pt-4">
                <h3 className="mt-0 text-[20px]/[125%]">{item.title}</h3>
                <p className="mb-0 text-body text-fg/80">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="relative mt-12 ml-[20%] max-w-150 text-body max-lg:ml-0">
            Flock richt het platform voor je in en blijft het ondersteunen. Je hoeft het niet zelf te beheren.
          </p>
        </Container>
      </Section>

      {/* 5 Past dit bij jouw proces? */}
      <Section className="block max-lg:block max-lg:py-16">
        <Container size="medium" className="grid grid-cols-2 items-center gap-12 max-lg:grid-cols-1 max-lg:gap-6">
          <div>
            <Eyebrow>Past dit bij jouw proces?</Eyebrow>
            <Title>Informatie komt rommelig binnen, maar moet gestructureerd verder.</Title>
            <p className="mb-0 text-body">
              Het werkt goed bij processen waar gegevens in wisselende vorm binnenkomen en daarna als gestructureerde,
              controleerbare gegevens verder moeten in je systemen.
            </p>
          </div>
          <div>
            <div role="list" className="flex flex-wrap gap-3">
              {PROCESSES.map((label, i) => (
                <div
                  role="listitem"
                  key={label}
                  className={cn(
                    'rounded-full border-2 border-yellow px-5 py-2 font-bold',
                    i === 0 ? 'bg-yellow text-black' : 'text-fg',
                  )}
                >
                  {label}
                </div>
              ))}
            </div>
            <p className="mt-4 mb-0 text-body text-fg/70">en andere processen met wisselende input</p>
          </div>
        </Container>
      </Section>

      {/* 6 Contact */}
      <Section className="block bg-yellow max-lg:block max-lg:py-16">
        <Container size="medium" className="grid grid-cols-[1fr_auto] items-center gap-12 max-lg:grid-cols-1">
          <div>
            <h2 className="mt-0 text-left text-[44px]/[110%] text-black max-lg:text-[36px] max-sm:text-[28px]">
              Begin met stap één.
            </h2>
            <p className="max-w-150 text-body text-black">
              We helpen je op weg: van de workshop en de proof of concept tot een gemeten resultaat op je eigen data, en
              daarna naar productie.
            </p>
            <Button
              href={MAIL}
              label="Plan een kennismaking"
              className="mt-8 w-fit bg-black text-white hover:bg-page max-sm:mx-0"
            />
          </div>
          <div className="flex items-center gap-5 bg-black p-6">
            <Img
              src={MAUREEN_PHOTO}
              alt=""
              className="size-24 flex-none rounded-full border-2 border-yellow object-cover"
              sizes="96px"
            />
            <div>
              <p className="mb-1 text-[12px] font-bold tracking-[2px] text-yellow uppercase">
                Meer weten? Ik sta voor je klaar
              </p>
              <p className="mb-0 font-display text-[20px] tracking-[.6px] text-white uppercase">
                Maureen van der Sluis
              </p>
              <p className="mb-1 text-fg/70">Flock.</p>
              <a href={`mailto:${AI_CONTACT_EMAIL}`} className="font-bold text-yellow hover:text-white">
                {AI_CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
