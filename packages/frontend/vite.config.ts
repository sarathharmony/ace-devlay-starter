import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    preserveSymlinks: false,
    // Same as DevLay Master — avoids duplicate react-markdown / style-to-js copies
    // that break ESM default imports when devlay-oss is excluded from pre-bundle.
    dedupe: ['react', 'react-dom', 'react-markdown', 'style-to-js', 'style-to-object'],
  },
  optimizeDeps: {
    // DevLay is dynamic-imported by DevLayCustomerShell, so Vite's initial scan
    // can't see its deps. Exclude the package itself, then force-include its
    // ENTIRE runtime dep set below so the first optimize captures everything in
    // one pass (no runtime discovery -> no endless 504 re-optimize loop).
    // .npmrc hoisting (shamefully-hoist) makes all of these resolvable here.
    exclude: ['@acetoprod/devlay-oss'],
    include: [
      '@monaco-editor/react',
      'monaco-editor',
      'html2canvas',
      'mermaid',
      'react-joyride',
      'react-markdown',
      'socket.io-client',
      'react-dom/client',
      'dayjs',
      'style-to-js',
      'style-to-object',
    ],
    needsInterop: ['style-to-js', 'style-to-object', 'dayjs', 'html2canvas'],
  },
  server: {
    host: true,
    strictPort: true,
    port: process.env.VITE_PORT ? parseInt(process.env.VITE_PORT, 10) : 5173,
    proxy: {
      // DevLay embed platform sign-in needs same-origin proxies so the
      // two-token flow (platform JWT -> engine JWT) resolves without CORS:
      //   /gateway-api/* -> ace-engine  (:3002) — engine auth + from-platform
      '/gateway-api': {
        target: process.env.VITE_GATEWAY_INTERNAL_URL || 'http://127.0.0.1:3002',
        changeOrigin: true,
        ws: true,
        rewrite: (path) => path.replace(/^\/gateway-api/, ''),
      },
      // DevLay Master console. The engine serves it at /__master/ on :3002.
      // On dev VMs the frontend often serves :80 directly (VITE_PORT=80, nginx
      // disabled), so without this proxy the SPA catch-all would shadow
      // /__master/ and return the app HTML. Proxying here makes Master reachable
      // at <host>/__master/ regardless of whether nginx or Vite owns :80.
      '/__master': {
        target: process.env.VITE_GATEWAY_INTERNAL_URL || 'http://127.0.0.1:3002',
        changeOrigin: true,
        ws: true,
      },
    },
    // When on port 80 (no nginx), HMR uses same port.
    hmr: process.env.VITE_HMR_PORT
      ? { clientPort: parseInt(process.env.VITE_HMR_PORT, 10) }
      : true,
  },
});
