import localFont from 'next/font/local';

export const spaceGrotesk = localFont({
  src: [{ path: './SpaceGrotesk.woff2', weight: '300 700', style: 'normal' }],
  fallback: ['system-ui', 'sans-serif'],
});
