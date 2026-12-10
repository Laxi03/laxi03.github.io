import './podium.css';

export const viewport = { themeColor: '#09090c', colorScheme: 'dark' };

export default function PodiumLayout({ children }) {
  return <html lang="en"><body className="pd">{children}</body></html>;
}
