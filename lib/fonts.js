import { Dancing_Script, Poppins, Cinzel } from 'next/font/google';

export const script = Dancing_Script({ subsets: ['latin'], weight: ['700'], variable: '--font-script', display: 'swap' });
export const sans = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-sans', display: 'swap' });
export const serif = Cinzel({ subsets: ['latin'], weight: ['700'], variable: '--font-serif', display: 'swap' });
import { Nunito } from 'next/font/google';
export const nunito = Nunito({ subsets: ['latin'], weight: ['400', '600', '700', '800', '900'], variable: '--font-nunito', display: 'swap' });
