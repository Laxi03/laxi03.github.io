export const dynamic = 'force-static';

export default function robots() {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://laszloakoskun.hu';
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL(base + '/sitemap.xml', origin).href,
  };
}
