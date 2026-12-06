import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { serviceContent } from '@/lib/seo-content';

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();
    const url = (p: string) => `${SITE.url}${p}`;
    return [
        { url: url('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
        { url: url('/yeni-evlenenlere-ev-tadilati'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
        ...serviceContent.map((s) => ({ url: url(`/hizmetler/${s.slug}`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.9 })),
        { url: url('/hizmet-bolgeleri'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
        { url: url('/sss'), lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    ];
}
