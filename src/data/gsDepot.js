/**
 * GS Dépôt: featured case study 03 in #work.
 *
 * A client's internal tool, shown with the client's agreement. Text only: no screenshots,
 * logo or links, because the screens hold the client's data.
 */

export const gsDepot = {
  id: 'gs-depot',
  name: 'GS Dépôt',
  subline: "Warehouse picking dashboard for a client's depot",
  status: 'LIVE · internal tool',
  role: 'Sole engineer (freelance, client project)',
  period: 'Nov – Dec 2026',

  links: [],

  summary:
    "Invoices arrive as PDFs from the client's invoicing software, which has no API. The system reads them, matches each product reference against its own catalogue, and gives the team pick lists sorted by floor and shelf on their phones.",

  metrics: [{ value: '2 WEEKS', label: 'First call to production' }],

  highlights: [],

  tags: ['Next.js', 'Prisma', 'PostgreSQL', 'Docker'],
};
