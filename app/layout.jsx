import './globals.css';

export const metadata = {
  title: 'Jump In with Anna & Archie | Animated comedy series',
  description: 'Two sports-mad lemurs. A world of sports to discover. Explore the proposed animated series and development partnerships.',
  openGraph: { title: 'Jump In with Anna & Archie', description: 'More children. More sport. An original animated comedy series in development.', type: 'website', images: ['/images/share.webp'] },
  robots: { index: false, follow: false },
  icons: { icon: { url: '/icon.svg', type: 'image/svg+xml', sizes: 'any' } },
};
export default function RootLayout({ children }) {
  return <html lang="en-GB"><body>{children}</body></html>;
}
