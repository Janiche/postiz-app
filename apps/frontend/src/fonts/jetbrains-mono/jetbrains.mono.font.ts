import localFont from 'next/font/local';

export const jetbrainsMono = localFont({
  src: [{ path: './JetBrainsMono.woff2', weight: '100 800', style: 'normal' }],
  fallback: ['monospace'],
});
