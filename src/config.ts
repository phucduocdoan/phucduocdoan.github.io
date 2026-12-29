// Site-wide values. Edit here only.
export const SITE = {
  url: 'https://phucduocdoan.github.io',
  name: 'Phuc Duoc Doan',
  title: 'AI Engineer | Document AI, RAG & Workflow Automation',
  description:
    'AI Engineer building document-processing workflows, retrieval-based assistants and practical AI integrations.',
  location: 'Viet Nam, GMT+7',
  github: 'https://github.com/phucduocdoan',
  email: 'doanphucduoc2@gmail.com',
  // Upwork is hidden everywhere while this is empty.
  upwork: '',
  defaultOg: '/og/home.png',
} as const;

export const upworkOn = SITE.upwork !== '';
