import './globals.css';
import { script, sans, serif, nunito } from '@/lib/fonts';

export const metadata = {
  title: 'Dairy Milk — A 3D Chocolate Experience',
  description: 'Explore every Dairy Milk chocolate variant in an animated, interactive 3D experience.',
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#2a0757' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${script.variable} ${sans.variable} ${serif.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}
