// Site-wide values. Edit here only.
export const SITE = {
  url: 'https://phucduocdoan.github.io',
  name: 'Phuc Duoc Doan',
  // Profile title from the Upwork pack.
  title: 'AI Engineer: LLM Agents, RAG, Python',
  description:
    'AI engineer building LLM agents and RAG for tables and documents: computed numbers, cited answers, and assistants that confirm before they write data.',
  location: 'Viet Nam, GMT+7',
  github: 'https://github.com/phucduocdoan',
  // Upwork is hidden everywhere while this is empty.
  // To turn it on, set it to the profile URL, e.g. 'https://www.upwork.com/freelancers/~...'.
  upwork: '',
  defaultOg: '/og/home.png',
} as const;

export const upworkOn = SITE.upwork !== '';
