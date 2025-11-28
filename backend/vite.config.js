import { defineConfig, loadEnv } from 'vite'
import laravel from 'laravel-vite-plugin'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      laravel({
        input: ['resources/js/app.jsx', 'resources/css/app.css'],
        refresh: true,
      }),
      react(),
    ],

    // 🌐 Servidor de desarrollo dentro de Docker
    server: {
      host: '0.0.0.0',        // hace que Vite escuche dentro del contenedor Node
      port: 5173,
      strictPort: true,
      watch: { usePolling: true }, // arregla hot reload en Docker Desktop
      cors: true,             // permite que Laravel (localhost:8080) acceda sin CORS

      // ⚡ Hot Module Replacement (para React/Inertia)
      hmr: {
        host: 'localhost',    // esto es lo que ve tu navegador
        protocol: 'ws',
        port: 5173,
      },
    },

    // 🏗️ Build de producción (cuando ejecutes npm run build)
    build: {
      outDir: 'public/build',
      manifest: true,
      emptyOutDir: true,
      rollupOptions: {
        output: {
          manualChunks: undefined,
        },
      },
    },

    // 🔍 Resolución rápida (para usar @ como alias de resources/js)
    resolve: {
      alias: {
        '@': '/resources/js',
      },
    },
  }
})
