// Dodaje osnovnu putanju sajta (npr. /portfolio na GitHub Pages; na Vercel-u je prazna).
export const withBase = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;
