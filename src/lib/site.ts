export const site = {
  name: 'CoffeeRMS',
  companyName: 'CoffeeRMS',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://coffeerms.com').replace(/\/$/, ''),
  title: 'CoffeeRMS | Turn ChatGPT into your hiring channel',
  description:
    'CoffeeRMS captures intent inside the conversation itself, turning a simple exchange into discovery, application, screening, and hiring momentum.',
  ogDescription:
    'Turn ChatGPT into your hiring channel with CoffeeRMS. Capture candidate intent, trigger screening, and move recruiters faster with structured evidence.',
  locale: 'en_US',
  docsUrl: 'https://docs.coffeerms.com',
  ogImagePath: '/opengraph-image',
  ogImageAlt:
    'CoffeeRMS landing hero preview showing a conversational hiring flow from candidate intent to recruiter review.',
  keywords: [
    'conversational hiring',
    'hiring through chatgpt',
    'chatgpt recruiting',
    'ai recruitment software',
    'recruiting workflow automation',
    'applicant tracking system',
    'candidate screening platform',
    'recruitment operations',
  ],
} as const;

export function absoluteUrl(path = '/') {
  return new URL(path, `${site.url}/`).toString();
}
