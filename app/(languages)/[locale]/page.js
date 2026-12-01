import { metadataFor, Portfolio } from '../../../components/portfolio';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return metadataFor(locale);
}

export default async function LocalePage({ params }) {
  const { locale } = await params;
  return <Portfolio locale={locale} />;
}
