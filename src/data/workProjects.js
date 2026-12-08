/**
 * Earlier work: the compact list under the featured case studies in #work.
 * Each entry renders as name · one line · one link. `tags` is not shown in that list; it is kept
 * for the skill map (src/components/skill-map), which matches projects to skills by tag.
 *
 * Note: There is no public GitHub repository named "Recruiter" on github.com/Aziiz01.
 * **ResuMatch** is the project that matches résumés to job postings (recruiting / hiring workflow).
 * Sources: README.md in Aziiz01/ResuMatch and Aziiz01/Flous.
 */

export const workProjects = [
  {
    title: 'disclosure-engine',
    summary: 'Multi-tenant .NET 8 API for structured financial disclosures, with audit log and XBRL parser',
    tags: ['.NET 8', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Clean Architecture', 'Multi-Tenant SaaS', 'MinIO', 'Docker'],
    projectLink: 'https://github.com/Aziiz01/disclosure-engine',
    linkLabel: 'GitHub',
  },
  {
    title: 'Flous',
    summary: '3D visualisation of Tunisian dinar amounts as stacks of bills',
    tags: ['React', 'Three.js', 'GSAP', 'Tailwind CSS'],
    projectLink: 'https://flous-six.vercel.app',
    linkLabel: 'Live demo',
  },
  {
    title: 'ResuMatch',
    summary: 'Compares a résumé with a job description and suggests CV improvements',
    tags: ['Next.js', 'TypeScript', 'Hugging Face', 'LaTeX'],
    projectLink: 'https://resu-match-eight.vercel.app/',
    linkLabel: 'Live demo',
  },
  {
    title: 'Elite',
    summary: 'Fashion and makeup storefront on React, Node and MongoDB',
    tags: ['React', 'Node.js', 'MongoDB', 'Ecommerce'],
    projectLink: 'https://elite-ecru-alpha.vercel.app/',
    linkLabel: 'Live demo',
  },
  {
    title: 'FreeAI',
    summary: 'Eight prompt-driven AI tools in one Next.js interface',
    tags: ['Next.js', 'TypeScript', 'OpenAI API', 'Tailwind CSS'],
    projectLink: 'https://ai-lemon-ten.vercel.app/',
    linkLabel: 'Live demo',
  },
  {
    title: 'AI PDF Reader',
    summary: 'Upload a PDF and explore it with AI-assisted extraction',
    tags: ['AI', 'Vercel', 'Frontend'],
    projectLink: 'https://pdf-69zi.vercel.app/',
    linkLabel: 'Live demo',
  },
];
