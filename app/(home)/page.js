import { metadataFor, Portfolio } from '../../components/portfolio';

export const metadata = {
  ...metadataFor('en'),
  verification: { google: 'hmJSrX4IH7mH-SZJDhPSNnVHcwUIKM37KMh5RJhVNfE' },
};
export default function Home() {
  return <Portfolio locale="en" />;
}
