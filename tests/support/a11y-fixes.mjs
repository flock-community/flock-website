// Intentional differences from the original site: accessibility fixes found with Lighthouse.
// The content test applies them to the original's snapshot before comparing.
// (Screen-reader-only headings need no entry: the snapshot leaves out .sr-only.)

/** Headings whose level changed, or that are no longer headings (null), per page. */
const HEADINGS = {
  // checkmarked claims looked like h4s but aren't headings: <div class="h4">
  '/cases': {
    'H4: Frontrunners in technologie': null,
    'H4: altijd het beste resultaat': null,
    'H4: Alle kennis in huis': null,
  },
  '/events': {
    'H4: Blijf op de hoogte van de laatste ontwikkelingen': null,
    'H4: Leer met elkaar en van elkaar': null,
    'H4: Mooi netwerk van mensen met passie': null,
  },
  // second h1, styled as part of the h2 above it: <div class="h1">
  '/werken-bij': { 'H1: ENTHOUSIASTE ENGINEERS': null },
  // the page had no h1: <h1 class="h2">
  '/404': { 'H2: Page Not Found': 'H1: Page Not Found' },
  // h4s directly under the h1: <h2 class="h4">
  '/cases/wirespec': {
    'H4: But in practice, open API specs are huge and for that reason difficult to maintain.': 'H2: But in practice, open API specs are huge and for that reason difficult to maintain.',
    'H4: Wirespec isn’t a programming language but rather a contract specification language, one which describes how data is organised and moved around within a software system.': 'H2: Wirespec isn’t a programming language but rather a contract specification language, one which describes how data is organised and moved around within a software system.',
    'H4: Current status': 'H2: Current status',
  },
};

/** Alt texts the original left empty or as a placeholder; links with only an image now get a name. */
const EMPTY_ALTS = new Set(['', 'Alt Text']);

/** Apply the fixes to the original's snapshot (`expected`), given the rebuild's (`actual`). */
export function applyA11yFixes(path, expected, actual) {
  const headings = HEADINGS[path] ?? {};
  expected.headings = expected.headings
    .map((h) => (h in headings ? headings[h] : h))
    .filter((h) => h !== null);
  // "<file> | <alt>": an empty/placeholder alt may have become a real one, for the same image
  expected.images = expected.images.map((img, i) => {
    const [file, alt] = img.split(' | ');
    const [actualFile, actualAlt] = (actual.images[i] ?? '').split(' | ');
    return EMPTY_ALTS.has(alt) && actualFile === file && actualAlt ? actual.images[i] : img;
  });
  return expected;
}
