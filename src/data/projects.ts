// Open-source projects and research implementations, shown in this order.

export type Project = {
  name: string;
  description: string; // one or two sentences
  url?: string; // project home or repository
  links?: { label: string; href: string }[];
  year?: string; // e.g. "2026" or "2026–"
};

export const projects: Project[] = [
  // Example:
  // {
  //   name: 'project-name',
  //   description: 'What it does and why it exists.',
  //   url: 'https://github.com/nkch1k/project-name',
  //   year: '2026–',
  // },
];
