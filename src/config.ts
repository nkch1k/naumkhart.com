// Site-wide facts. Everything marked TODO is a placeholder waiting for real content.
// Empty strings are treated as "not set" and are not rendered.

export const site = {
  name: 'Naum Khart',
  url: 'https://naumkhart.com',
  // TODO: professional title / affiliation, e.g. "Research Engineer, <Organisation>".
  role: '',
  description:
    'Personal website of Naum Khart: research, publications, writing and projects in artificial intelligence, deep learning, machine learning systems and LLM research.',
  // TODO: optional portrait. Put the file in public/ and set e.g. '/portrait.jpg'.
  portrait: '',
  // TODO: optional PDF CV. Put the file in public/ and set e.g. '/cv.pdf'.
  cvPdf: '',
  lang: 'en',
};

export const links = {
  email: '', // TODO
  github: 'https://github.com/nkch1k',
  scholar: '', // TODO: Google Scholar profile URL
  arxiv: '', // TODO: arXiv author page URL
  orcid: '', // TODO
  linkedin: '', // TODO
  x: '', // TODO
};

export const linkLabels: Record<keyof typeof links, string> = {
  email: 'Email',
  github: 'GitHub',
  scholar: 'Google Scholar',
  arxiv: 'arXiv',
  orcid: 'ORCID',
  linkedin: 'LinkedIn',
  x: 'X',
};

export const nav = [
  { href: '/research/', label: 'Research' },
  { href: '/publications/', label: 'Publications' },
  { href: '/blog/', label: 'Blog' },
  { href: '/projects/', label: 'Projects' },
  { href: '/cv/', label: 'CV' },
];

export const researchInterests = [
  'Artificial intelligence',
  'Deep learning',
  'Machine learning systems',
  'Large language models',
];

/** External links that are set, in display order, as [label, href]. */
export function activeLinks(): [string, string][] {
  return (Object.keys(links) as (keyof typeof links)[])
    .filter((k) => links[k])
    .map((k) => [linkLabels[k], k === 'email' ? `mailto:${links[k]}` : links[k]]);
}
