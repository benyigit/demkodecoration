import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { serviceContent } from '@/lib/seo-content';
import { seoGuides } from '@/lib/seo-guides';
import { districts } from '@/lib/districts';

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();
    const url = (p: string) => `${SITE.url}${p}`;
    return [
        { url: url('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
        { url: url('/gaziosmanpasa-nalbur'), lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
        { url: url('/yeni-evlenenlere-ev-tadilati'), lastModified: now, changeFrequency: 'monthly', priority: 0.95 },
        ...serviceContent.map((s) => ({
            url: url(`/hizmetler/${s.slug}`),
            lastModified: now,
            changeFrequency: 'monthly' as const,
            priority: 0.9,
        })),
        { url: url('/rehber'), lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
        ...seoGuides.map((g) => ({
            url: url(`/rehber/${g.slug}`),
            lastModified: now,
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        })),
        { url: url('/hizmet-bolgeleri'), lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
        ...districts.map((d) => ({
            url: url(`/bolgeler/${d.slug}`),
            lastModified: now,
            changeFrequency: 'monthly' as const,
            priority: 0.85,
        })),
        { url: url('/sss'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    ];
}
