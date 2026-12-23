import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { IS_STAGING } from '@/lib/seo';

/**
 * Search engines and AI assistants are welcome everywhere except the form API.
 * AI crawlers are listed by name so the site can be read, indexed and cited by ChatGPT, Claude,
 * Perplexity, Gemini, Copilot, Meta AI, Apple Intelligence, DuckDuckGo and others.
 * Staging is closed to every crawler so it never competes with the live site.
 */
const AI_AND_SEARCH_BOTS = [
  // Search engines
  'Googlebot', 'Bingbot', 'DuckDuckBot', 'Applebot', 'YandexBot', 'Baiduspider',
  // OpenAI: ChatGPT search, user-requested fetches, model training
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
  // Anthropic: Claude search, user-requested fetches, model training
  'Claude-SearchBot', 'Claude-User', 'ClaudeBot',
  // Perplexity
  'PerplexityBot', 'Perplexity-User',
  // Google Gemini and AI features, Apple Intelligence
  'Google-Extended', 'Applebot-Extended',
  // Microsoft Copilot uses Bingbot; Meta AI; Amazon; DuckDuckGo AI answers; Mistral; Common Crawl (used by many models)
  'meta-externalagent', 'meta-webindexer', 'Amazonbot', 'DuckAssistBot', 'MistralAI-User', 'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  if (IS_STAGING) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    rules: [
      ...AI_AND_SEARCH_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: '/api/' })),
      { userAgent: '*', allow: '/', disallow: '/api/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
