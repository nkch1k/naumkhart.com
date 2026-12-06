// CV entries. Each section is rendered newest first in the order written here.
// An empty section shows a short placeholder line.

export type CvEntry = {
  period: string; // e.g. "2024 – present"
  title: string; // role or degree
  org: string; // organisation or institution
  location?: string;
  details?: string[];
};

export type CvSection = { heading: string; entries: CvEntry[] };

export const cv: CvSection[] = [
  { heading: 'Experience', entries: [] }, // TODO
  { heading: 'Education', entries: [] }, // TODO
  { heading: 'Open-source contributions', entries: [] }, // TODO
  { heading: 'Awards and service', entries: [] }, // TODO
];
