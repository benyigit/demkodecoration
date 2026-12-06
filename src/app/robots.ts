import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// Arama motorları VE yapay zeka botlarına (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended vb.) açık.
export default function robots(): MetadataRoute.Robots {
    const ai = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-Web', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bytespider'];
    return {
        rules: [
            { userAgent: '*', allow: '/' },
            ...ai.map((userAgent) => ({ userAgent, allow: '/' })),
        ],
        sitemap: `${SITE.url}/sitemap.xml`,
        host: SITE.url,
    };
}
