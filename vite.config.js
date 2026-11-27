import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'
import { fileURLToPath, URL } from 'node:url'
export default defineConfig(({ command }) => ({
  plugins: [
    vue(),
    VitePWA({
      workbox: {
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, // 4 Mo (ou 5 * 1024 * 1024 pour 5 Mo)
        runtimeCaching: [
          {
            urlPattern: /\.(?:js|css)$/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'scripts-styles',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 7 * 24 * 60 * 60, // 7 jours
              },
            },
          },
        ]
      },
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
      manifest: {
        name: 'My Edisac Offline',
        short_name: 'AppOffline',
        description: 'Application fonctionnant hors ligne',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      },
      // workbox: {
      //   globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
      //   runtimeCaching: [
      //     {
      //       urlPattern: /^https:\/\/my\.edisac\.com\/api\/.*/i,
      //       handler: 'NetworkFirst',
      //       options: {
      //         cacheName: 'api-cache',
      //         expiration: {
      //           maxEntries: 50,
      //           maxAgeSeconds: 24 * 60 * 60 // 24 heures
      //         },
      //         networkTimeoutSeconds: 10
      //       }
      //     },
      //     {
      //       urlPattern: /^https:\/\/my\.edisac\.com\/.*/i,
      //       handler: 'StaleWhileRevalidate',
      //       options: {
      //         cacheName: 'static-cache',
      //         expiration: {
      //           maxEntries: 100,
      //           maxAgeSeconds: 30 * 24 * 60 * 60 // 30 jours
      //         }
      //       }
      //     }
      //   ]
      // }
    })
  ],
  build: {
    sourcemap: false // ne pas publier le code source d'origine en production
  },
  // En production : retire console.log / console.debug et debugger (console.error et console.warn restent)
  esbuild: command === 'build' ? { pure: ['console.log', 'console.debug'], drop: ['debugger'] } : {},
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    proxy: {
      '/cegid-api': {
        target: 'https://98661025-retail-ondemand.cegid.cloud',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/cegid-api/, ''),
        secure: false,
        headers: {
          'Access-Control-Allow-Origin': '*'
        }
      }
    }
  }
}))
