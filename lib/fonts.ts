import localFont from 'next/font/local';
import { Instrument_Serif } from 'next/font/google';

// Shared font definitions, used by the live site and the archived versions.

export const neueHaas = localFont({
    src: [
        { path: '../public/fonts/neuehaasgrotesk/NeueHaasDisplay-Roman.ttf', weight: '400', style: 'normal' },
        { path: '../public/fonts/neuehaasgrotesk/NeueHaasDisplay-Mediu.ttf', weight: '500', style: 'normal' },
        { path: '../public/fonts/neuehaasgrotesk/NeueHaasDisplay-Bold.ttf', weight: '700', style: 'normal' },
        { path: '../public/fonts/neuehaasgrotesk/NeueHaasDisplay-Black.ttf', weight: '900', style: 'normal' },
    ],
    variable: '--font-neue-haas',
    display: 'swap',
});

export const instrumentSerif = Instrument_Serif({
    weight: '400',
    style: ['normal', 'italic'],
    subsets: ['latin'],
    variable: '--font-instrument-serif',
    display: 'swap',
});
