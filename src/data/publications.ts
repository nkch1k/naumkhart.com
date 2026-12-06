// Add entries here; the Publications page groups them by year, newest first.
// Your own name in `authors` is set in bold automatically.

export type Publication = {
  title: string;
  authors: string[];
  venue: string; // e.g. "NeurIPS 2027", "arXiv preprint", "Technical report"
  year: number;
  kind: 'paper' | 'preprint' | 'report';
  links?: { pdf?: string; arxiv?: string; code?: string; doi?: string; slides?: string };
  bibtex?: string;
  note?: string; // e.g. "Oral", "Workshop"
};

export const publications: Publication[] = [
  // Example (remove the comment markers to use):
  // {
  //   title: 'Title of the paper',
  //   authors: ['Naum Khart', 'Co Author'],
  //   venue: 'arXiv preprint',
  //   year: 2027,
  //   kind: 'preprint',
  //   links: { arxiv: 'https://arxiv.org/abs/xxxx.xxxxx', code: 'https://github.com/nkch1k/...' },
  //   bibtex: `@article{khart2027title, ...}`,
  // },
];
