import type { MetadataRoute } from 'next';
import { LANDING_URL } from '@shared/seo/site';

// Only the landing is public; the app and the sign in pages are noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: LANDING_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }];
}
