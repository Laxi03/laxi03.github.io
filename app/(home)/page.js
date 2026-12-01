import { metadataFor, Portfolio } from '../../components/portfolio';

export const metadata = metadataFor('en');
export default function Home() {
  return <Portfolio locale="en" />;
}
