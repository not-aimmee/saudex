import { defineConfig } from "vite";
import { writeFileSync, existsSync } from "fs";
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

const routes = [
  "/",
  "/industries/",
  "/services/",
  "/contact/",
  "/partner-contact/",
  "/industries/cold-chain/",
  "/industries/e-commerce/",
  "/industries/fmcg-industry/",
  "/industries/food-beverages/",
  "/industries/horeca/",
  "/industries/retail/",
  "/industries/agriculture/",
  "/services/customs/",
  "/services/distribution/",
  "/services/fmcg/",
  "/services/freight/",
  "/services/impo-expo/",
  "/services/supply-chain/",
  "/services/warehousing/",
  "/about-us/",
  "/team/",
  "/case-studies/",
  "/commodity/",
  "/shipping-glossary/",
  "/hts-code-finder/",
  "/resources/hts_code_finder/",
  "/tools/container_load_calculator/",
  "/tools/incoterms/",
  "/tools/rate-search/",
  "/careers/",
  "/be-our-partner/",
  "/privacy-policy/",
  "/terms-of-service/",
];

const trailingSlashSitemap = {
  name: "trailing-slash-sitemap",
  apply: "build" as const,
  closeBundle() {
    const distDir = path.resolve(__dirname, "dist");
    if (!existsSync(distDir)) return; // build failed earlier, don't hide the real error

    const urls = [...new Set(routes)].map(
      (route) => `    <url><loc>https://saudexglobal.com${route}</loc></url>`,
    );
    const sitemapXml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls,
      '</urlset>',
      '',
    ].join('\n');

    writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml);
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    trailingSlashSitemap,
  ],
  base:'/',
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2020',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info'],
      },
      mangle: true,
      format: {
        comments: false,
      },
    },
    rollupOptions: {
    maxParallelFileOps: 20,
    // Zod's pure-annotation comments are benign; keep other Rollup warnings visible.
    onwarn(warning, defaultHandler) {
      const zodAnnotationWarning =
        warning.code === "INVALID_ANNOTATION" &&
        (warning.id?.includes("node_modules/zod/") ||
          warning.id?.includes("node_modules\\zod\\"));

      if (!zodAnnotationWarning) defaultHandler(warning);
    },
    output: {
      manualChunks: {
        'react-vendor': ['react', 'react-dom'],
      },
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
    cssCodeSplit: true,
    reportCompressedSize: false,
    chunkSizeWarningLimit: 1000,
    sourcemap: false,
  },
  server: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
  preview: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
})