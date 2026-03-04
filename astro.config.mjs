import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import AstroPWA from '@vite-pwa/astro';

// https://astro.build/config
export default defineConfig({
  site: 'https://larsen-evans-cazino.vercel.app',
  integrations: [
    AstroPWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'LARSEN EVANS CAZINO',
        short_name: 'LARSEN EVANS',
        description: 'Prémiová aplikácia pre slovenské kasína',
        theme_color: '#2E7D32',
        background_color: '#F1F8F4',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,gif,webp,woff,woff2}'],
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});