import '../../site.css';

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: 'hu' }, { locale: 'en' }];
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  return <html lang={locale}><body>{children}</body></html>;
}
