import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { replaceMetaTagsInHTML } from "./src/lib/route-seo-map";
import { sitemapPlugin } from "./src/lib/generate-sitemap";
import { courseRoutes, coursePageRoutes } from "./src/lib/course-seo";

// List of all public routes to pre-render as static HTML
const prerenderRoutes = [
  '/',
  '/about',
  '/faq',
  '/courses',
  '/guides',
  '/blog',
  '/demo',
  '/privacy',
  '/get-started',
  '/pricing',

  // Blog posts
  '/blog/golf-score-tracking-tips',
  '/blog/how-to-drop-shots-off-handicap',
  '/blog/improve-your-golf-swing',
  '/blog/course-management-tips',
  '/blog/understanding-golf-handicap-system',
  '/blog/stableford-scoring',
  '/blog/how-to-break-100',
  '/blog/match-play-scoring',
  '/blog/putts-per-round',
  '/blog/how-to-calculate-golf-handicap',
  '/blog/golf-stats-to-track',
  '/blog/playing-without-phone',
  '/blog/course-leaderboards',
  '/blog/golf-scoring-terms',
  '/blog/what-is-a-good-golf-score',
  '/blog/journal-18-meets-mybirdieboard',
  '/blog/track-golf-courses-played',
  '/blog/kent-golf-bucket-list',
  '/blog/essex-golf-bucket-list',
  '/blog/nomadic-golfer-scoring-guide',

  // Guides
  '/guides/how-to-track-golf-scores',
  '/guides/golf-handicap-calculator',
  '/guides/golf-performance-analytics',
  '/guides/golf-statistics-tracker',
  '/guides/golf-performance-metrics',
  '/guides/how-to-improve-at-golf-using-data',
  '/guides/post-round-golf-analysis',
  '/guides/choosing-the-right-golf-score-tracker',
  '/guides/golf-score-tracking-guide',
  '/guides/golf-apps-without-phone-during-round',
  '/guides/how-to-analyse-golf-performance',
  '/guides/golf-statistics-to-track',
  '/guides/digital-golf-journal',
  '/guides/golf-score-tracker-vs-gps-apps',
  '/guides/how-to-break-90-using-stats',
  '/guides/golf-performance-analytics-explained',
  '/guides/golf-score-tracking-for-beginners',

  // Compare
  '/compare/best-golf-score-tracking-apps',

  // Tools
  '/tools/stableford-calculator',
  '/tools/handicap-calculator',

  // Individual course pages (generated from the build-time course snapshot)
  ...coursePageRoutes,
  ...courseRoutes,
];

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' && componentTagger(),
    mode === 'production' && sitemapPlugin(prerenderRoutes),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // SSR configuration
  ssr: {
    noExternal: [],
    external: ['https://cdn.gpteng.co/gptengineer.js'],
  },
  // SSG configuration for vite-react-ssg
  ssgOptions: {
    includedRoutes: () => prerenderRoutes,
    script: 'async',
    dirStyle: 'nested',
    mock: true,
    formatting: 'minify',

    /**
     * Post-render hook: inject route-specific SEO meta tags into <head>.
     *
     * react-helmet-async has a dual-package hazard (CJS vs ESM) that prevents
     * the Head/Helmet component from sharing context with HelmetProvider during SSG.
     * This hook bypasses that by injecting meta tags directly into the HTML string
     * after the page is rendered, ensuring each route gets its own unique
     * <title>, <meta description>, <link rel="canonical">, and OG tags.
     */
    onPageRendered(route: string, html: string) {
      return replaceMetaTagsInHTML(route, html);
    },
  },
}));
