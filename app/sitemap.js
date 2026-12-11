export const dynamic = 'force-static';

export default function sitemap() {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://laszloakoskun.hu';
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const languages = {
    hu: new URL(base + '/hu/', origin).href,
    en: new URL(base + '/en/', origin).href,
  };
  return [
    ...Object.values(languages).map(url => ({
      url,
      alternates: { languages: { ...languages, 'x-default': languages.en } },
    })),
    { url: new URL(base + '/podium/', origin).href },
    { url: new URL(base + '/podium/privacy/', origin).href },
  ];
}
