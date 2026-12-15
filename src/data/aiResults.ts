// The three AI results shown on /ai and in the "AI bij Flock" block on the homepage.
// Numbers and sentences are copied exactly from the design brief: don't round or add to them.

export type AiResult = {
  client: string;
  /** client logo (raster, src/assets/images); without one the client name is shown */
  logo?: string;
  topic: string;
  number: string;
  label: string;
  /** label with an asterisk pointing to the footnote under the cards */
  footnote?: boolean;
  problem: string;
  result: string;
  note?: string;
  /** full case; without one the card has no "Bekijk de case" link */
  href?: string;
};

export const AI_RESULTS: AiResult[] = [
  {
    client: 'Albert Heijn',
    topic: 'Factuurverwerking',
    number: '96%',
    label: 'van de facturen geaccepteerd zonder correctie',
    footnote: true,
    problem: 'facturen komen binnen in elk formaat. Een hele afdeling was bezig ze in te voeren.',
    result: 'invoeren kost nu hooguit één persoon één middag per week.',
    note: 'Circa 2.000 facturen per maand · live na 4 weken',
  },
  {
    client: 'Hubble',
    logo: '/assets/images/6734be88f91f986a0b7dc620_Hubble.png',
    topic: 'Leaseoffertes',
    number: '1.500+',
    label: 'prijsmatrices verwerkt sinds januari 2026',
    problem:
      'elke leasemaatschappij stuurt offertes en prijsmatrices in een eigen opmaak. Vergelijken ging met de hand.',
    result: 'offertes naast elkaar, zonder handwerk. Gebruikt door 7 klanten van Hubble.',
    href: '/cases/hubble-fleet-management',
  },
  {
    client: 'bol.',
    logo: '/assets/images/6734b9934e2dedad3350c734_bol.png',
    topic: 'Douanecodes',
    number: '98%',
    label: 'van de producten met de juiste douanecode',
    problem: 'door nieuwe EU-ontbossingsregels had bol. een douanecode nodig voor 18 miljoen producten.',
    result: 'een AI-agent classificeerde de 320.000 producten die geen regel kon plaatsen.',
    note: 'Gemeten op 500 gecontroleerde producten',
    href: '/cases/eu-deforestation-compliance-app-at-bol',
  },
];

export const AI_CONTACT_EMAIL = 'aigentic@flock.community';
