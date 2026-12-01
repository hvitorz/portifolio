import { defineConfig, loadEnv } from 'vite';

import { cloudflare } from "@cloudflare/vite-plugin";

// Turns og:image / twitter:image into absolute URLs when VITE_SITE_URL is set
// (LinkedIn and other crawlers ignore relative image paths).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const site = (env.VITE_SITE_URL || '').replace(/\/+$/, '');
  return {
    plugins: [{
      name: 'absolute-og',
      transformIndexHtml(html) {
        if (!site) return html;
        return html
          .replaceAll('content="/og.png"', `content="${site}/og.png"`)
          .replace('<meta property="og:type"', `<meta property="og:url" content="${site}/" />\n  <link rel="canonical" href="${site}/" />\n  <meta property="og:type"`);
      },
    }, cloudflare()],
  };
});