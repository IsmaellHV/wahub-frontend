// Public address of the landing, for canonical, share cards and the sitemap.
// Search engines need absolute URLs, so this is the one place where the domain
// is written down; the rest of the app keeps talking to the host it was served from.
const rawBase = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const BASE_PATH = rawBase && !rawBase.startsWith('/') ? `/${rawBase}` : rawBase;
export const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ismaelhv.com').replace(/\/$/, '');
export const LANDING_URL = `${SITE_ORIGIN}${BASE_PATH || '/'}`;

export const SEO = {
  title: 'waHub: WhatsApp + AI for builders',
  description: 'Connect WhatsApp numbers, plug in AI agents and automate replies, leads and broadcasts. Built for agencies and developers.',
  image: `${SITE_ORIGIN}${BASE_PATH}/og/wahub.png`,
  imageAlt: 'waHub: the new way to automate WhatsApp with AI agents',
};
