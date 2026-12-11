import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import pkg from './package.json' with { type: 'json' }

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      version: {
        name: pkg.version
      }
    })
  ],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version)
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src') // Alias @ to src directory
    }
  },
  server: {
    host: '0.0.0.0', // Allow access from any IP address
    port: 5000 // You can specify any available port
  }
})
