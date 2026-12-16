import type { MetadataRoute } from 'next'

import { SITE } from '@/data/site'

export default function robots(): MetadataRoute.Robots {
  const allowedUserAgents = [
    '*',
    'Googlebot',
    'Googlebot-Image',
    'Googlebot-Video',
    'Bingbot',
    'Applebot',
    'GPTBot',
    'ChatGPT-User',
    'OAI-SearchBot',
    'ClaudeBot',
    'Claude-Web',
    'Claude-SearchBot',
    'Claude-User',
    'anthropic-ai',
    'PerplexityBot',
    'Google-Extended',
    'Cohere-ai',
    'Meta-ExternalAgent',
    'Amazonbot',
    'FacebookExternalHit',
    'LinkedInBot',
    'Slackbot',
    'Discordbot',
  ]

  return {
    rules: allowedUserAgents.map((agent) => ({
      userAgent: agent,
      allow: [
        '/',
        '/caminhadas',
        '/privacidade',
        '/termos',
        '/llms.txt',
        '/llms-full.txt',
        '/.well-known/llms.txt',
        '/feed.xml',
        '/feed.json',
        '/sitemap.xml',
        '/video-sitemap.xml',
      ],
    })),
    sitemap: [`${SITE.url}/sitemap.xml`, `${SITE.url}/video-sitemap.xml`],
    host: SITE.url,
  }
}
