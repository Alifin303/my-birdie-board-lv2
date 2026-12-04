/**
 * Route-to-SEO metadata map for SSG build-time injection.
 *
 * During SSG, react-helmet-async's context doesn't propagate reliably
 * due to a dual-package hazard (CJS vs ESM module instances).
 * This map is used by the `onPageRendered` SSG hook in vite.config.ts
 * to inject the correct <title>, <meta>, <link rel="canonical">, and
 * Open Graph tags into each pre-rendered HTML file.
 *
 * IMPORTANT: Keep this map in sync with the SEOHead props in each page component.
 */

import { getStaticCourse, courseDisplayName, courseLocation, courseTitle, courseDescription, COURSES_TOTAL_PAGES } from './course-seo';

const SITE_URL = 'https://mybirdieboard.com';
const OG_IMAGE = `${SITE_URL}/og-image.png`;

interface RouteSEO {
  title: string;
  description: string;
  ogType?: string;
  ogImage?: string;
  keywords?: string;
}

export const routeSEOMap: Record<string, RouteSEO> = {
  // ===== Core pages =====
  '/': {
    title: 'Golf Score Tracker & Handicap Tracker App | MyBirdieBoard',
    description: 'Track golf scores after your round, calculate your handicap automatically, and see your performance improve over time. MyBirdieBoard is the distraction-free golf score tracker built for real golfers.',
    keywords: 'golf score tracking, golf handicap calculator, golf score tracker, golf performance analytics, course leaderboards, digital golf scorecard, golf logbook',
  },
  '/about': {
    title: 'About Us - Golf Score Tracking App | MyBirdieBoard',
    description: 'MyBirdieBoard is a distraction-free golf score tracker. Log rounds after you play, track handicap, and compete on course leaderboards.',
    keywords: 'golf score tracking, golf analytics, golf performance tracking, golf handicap, golf statistics tracker',
  },
  '/faq': {
    title: 'Golf Score Tracking FAQ | MyBirdieBoard',
    description: 'Answers to common golf tracking questions. Learn about handicaps, Stableford scoring, subscriptions, and how to add courses.',
    keywords: 'golf FAQ, golf score tracking questions, golf handicap FAQ, MyBirdieBoard help',
  },
  '/courses': {
    title: 'Golf Courses Directory | MyBirdieBoard',
    description: 'Browse golf courses with player stats and leaderboards. Find courses by location and compare your scores with other golfers.',
    keywords: 'golf courses, golf course directory, course leaderboards, golf course stats',
  },
  '/guides': {
    title: 'Golf Guides — Score Tracking, Handicaps & Performance | MyBirdieBoard',
    description: 'In-depth golf guides covering score tracking, handicap calculation, performance analytics, and the best golf apps. Improve your game with data-driven insights.',
    keywords: 'golf guides, golf score tracking guide, golf handicap guide, golf analytics, golf improvement',
  },
  '/blog': {
    title: 'Golf Blog - Tips, Analytics & Performance Insights | MyBirdieBoard',
    description: 'Expert golf tips, performance analytics insights, and score tracking strategies. Improve your golf game with data-driven advice from MyBirdieBoard\'s golf blog.',
    keywords: 'golf blog, golf tips, golf analytics, golf performance, golf score tracking tips, golf handicap advice',
  },
  '/demo': {
    title: 'Demo Dashboard - See MyBirdieBoard in Action',
    description: 'Experience MyBirdieBoard\'s golf tracking features with our interactive demo. See how easy it is to track scores, analyze performance, and improve your game.',
  },
  '/get-started': {
    title: 'Get Started — Track Golf Scores & Improve | MyBirdieBoard',
    description: 'Start tracking your golf scores, handicap, and performance for free. Log rounds after you play. No phone distractions on the course.',
    keywords: 'golf score tracker, track golf scores, golf handicap tracker, golf analytics, golf improvement',
  },
  '/privacy': {
    title: 'Privacy Policy - How MyBirdieBoard Protects Your Golf Data | MyBirdieBoard',
    description: 'Read MyBirdieBoard\'s Privacy Policy. Learn how we collect, protect, and handle your golf scores, account information, and personal data. Your privacy matters to us.',
    keywords: 'MyBirdieBoard privacy policy, golf app privacy, golf data protection, user data security',
  },

  '/pricing': {
    title: 'Pricing — Free & Pro Plans | MyBirdieBoard',
    description: 'Simple, honest golf score tracker pricing. Free forever plan for logging rounds and tracking your handicap. Pro at £2.99/month for WHS calculation and advanced analytics.',
    keywords: 'mybirdieboard pricing, golf tracker pricing, golf app free vs paid, golf handicap app price',
  },

  // ===== Blog posts =====
  '/blog/golf-score-tracking-tips': {
    title: '10 Essential Golf Score Tracking Tips for Better Performance | MyBirdieBoard',
    description: 'Master golf score tracking with these 10 proven tips. Learn professional techniques to improve your game through better data collection and analysis.',
    keywords: 'golf score tracking tips, golf performance tracking, digital golf scorecard, golf statistics, golf improvement',
    ogType: 'article',
  },
  '/blog/how-to-drop-shots-off-handicap': {
    title: 'How to Drop 5 Shots Off Your Handicap in One Season | MyBirdieBoard',
    description: 'A practical, data-driven guide to lowering your golf handicap by 5 shots in a single season. Learn which stats to track and where amateurs actually lose strokes.',
    keywords: 'how to lower golf handicap, drop shots off handicap, improve golf handicap, lower handicap fast, golf improvement plan',
    ogType: 'article',
  },
  '/blog/improve-your-golf-swing': {
    title: 'How to Improve Your Golf Swing - 10 Proven Tips for Better Performance | MyBirdieBoard',
    description: 'Fix common swing faults like slicing and hooking with 10 expert tips. Master grip, posture, rotation, and follow-through to hit more fairways and lower scores.',
    keywords: 'improve golf swing, golf swing tips, golf technique, better golf swing, golf fundamentals',
    ogType: 'article',
  },
  '/blog/course-management-tips': {
    title: 'Golf Course Management: Strategy Tips to Lower Your Score | MyBirdieBoard',
    description: 'Master golf course management with these strategic tips. Learn when to be aggressive, how to avoid big numbers, and make smarter decisions on the course.',
    keywords: 'golf course management, golf strategy, course management tips, smart golf, golf tactics',
    ogType: 'article',
  },
  '/blog/understanding-golf-handicap-system': {
    title: 'Understanding Golf Handicap System - Complete Guide 2026 | MyBirdieBoard',
    description: 'Complete guide to the World Handicap System (WHS). Understand slope ratings, course handicaps, score differentials, and how to establish your first handicap index.',
    keywords: 'golf handicap, handicap system, calculate golf handicap, handicap index, WHS, World Handicap System',
    ogType: 'article',
  },
  '/blog/stableford-scoring': {
    title: 'What is Stableford Scoring in Golf? Complete Guide & Calculator | MyBirdieBoard',
    description: 'Learn how Stableford scoring works in golf, how to calculate points for each hole, and why it\'s a popular alternative to stroke play. Track Stableford scores with MyBirdieBoard.',
    keywords: 'stableford scoring, stableford points, golf stableford, stableford calculator, stableford scoring system',
    ogType: 'article',
  },
  '/blog/how-to-break-100': {
    title: 'How to Break 100 in Golf: 15 Proven Tips for Beginners | MyBirdieBoard',
    description: 'Learn how to break 100 in golf with 15 proven tips. From course management to avoiding big numbers, discover strategies to help you shoot in the 90s.',
    keywords: 'how to break 100 in golf, break 100, golf tips for beginners, golf scoring tips',
    ogType: 'article',
  },
  '/blog/match-play-scoring': {
    title: 'How to Keep Score in Match Play Golf | MyBirdieBoard',
    description: 'Learn how to keep score in match play golf. Understand holes up/down, dormie, concessions, handicap strokes, and all the rules for match play scoring.',
    keywords: 'match play scoring, how to keep score match play, match play golf rules, match play vs stroke play, dormie, golf match play',
    ogType: 'article',
  },
  '/blog/putts-per-round': {
    title: 'How Many Putts Per Round is Good? Putting Stats by Handicap | MyBirdieBoard',
    description: 'Find out how many putts per round is good for your skill level. Putting averages by handicap, PGA Tour benchmarks, and tips to lower your putts per round.',
    keywords: 'putts per round, how many putts per round is good, putting average, putting stats, putts per GIR, golf putting statistics',
    ogType: 'article',
  },
  '/blog/how-to-calculate-golf-handicap': {
    title: 'How to Calculate Golf Handicap: Beginner\'s Guide | MyBirdieBoard',
    description: 'Learn how to calculate your golf handicap step by step. A simple beginner-friendly guide to the World Handicap System, score differentials, and handicap index.',
    keywords: 'how to calculate golf handicap, golf handicap for beginners, handicap index, score differential, World Handicap System',
    ogType: 'article',
  },
  '/blog/golf-stats-to-track': {
    title: 'Golf Stats You Should Track to Improve | MyBirdieBoard',
    description: 'Discover the most important golf statistics to track. From fairways hit to putts per round, learn which stats reveal where you\'re losing strokes.',
    keywords: 'golf stats to track, golf statistics, fairways in regulation, greens in regulation, putts per round, golf analytics',
    ogType: 'article',
  },
  '/blog/playing-without-phone': {
    title: 'Playing Golf Without Your Phone | Better Focus & Scores',
    description: 'Discover why playing golf without your phone improves focus, enjoyment, and performance — and how to track your rounds after the game.',
    keywords: 'distraction-free golf, golf focus and concentration, playing golf without a phone, track golf rounds after playing, post-round golf tracking',
    ogType: 'article',
  },
  '/blog/course-leaderboards': {
    title: 'Golf Course Leaderboards: Compete With Friends Without Playing Together | MyBirdieBoard',
    description: 'Learn how course-by-course leaderboards let you compete with friends and other golfers at your course — without needing to play at the same time.',
    keywords: 'golf course leaderboard, compete with friends golf, golf leaderboard app, course leaderboard golf, golf competition app, asynchronous golf competition',
    ogType: 'article',
  },
  '/blog/golf-scoring-terms': {
    title: 'Golf Scoring Terms Explained: Birdie, Bogey, Eagle & More | MyBirdieBoard',
    description: 'Learn every golf scoring term from birdie and bogey to eagle, albatross, and double bogey. A simple guide to understanding golf scorecard terminology for beginners.',
    keywords: 'golf scoring terms, birdie in golf, bogey meaning, eagle golf, albatross golf, par in golf, double bogey, golf terminology, golf scorecard terms',
    ogType: 'article',
  },
  '/blog/what-is-a-good-golf-score': {
    title: 'What is a Good Golf Score? Averages by Handicap, Age & Skill Level | MyBirdieBoard',
    description: 'Find out what a good golf score is for your level. Average golf scores by handicap, age, and skill level with benchmarks for beginners, intermediates, and low handicappers.',
    keywords: 'what is a good golf score, average golf score, good score in golf, average golf score by age, average golf score by handicap, golf score averages, beginner golf score',
    ogType: 'article',
  },
  '/blog/journal-18-meets-mybirdieboard': {
    title: 'Journal 18 Meets MyBirdieBoard: The Perfect Golf Tracking System',
    description: 'Use Journal 18 on the course to capture your round, then transfer it to MyBirdieBoard for a complete digital archive. The perfect golf tracking system.',
    keywords: 'Journal 18, Journal 18 digital companion, golf tracking app, golf journaling, digital golf journal, post-round golf tracking',
    ogType: 'article',
  },
  '/blog/nomadic-golfer-scoring-guide': {
    title: 'The Nomadic Golfer\'s Guide to Tracking Scores and Handicap (Without a Home Club)',
    description: 'No home club, no problem. Here\'s how nomadic golfers can keep an accurate handicap and a real record of every course they\'ve played.',
    keywords: 'nomadic golfer, golf handicap without club membership, iGolf handicap, OpenPlay handicap, track golf scores without home club',
    ogType: 'article',
  },
  '/blog/kent-golf-bucket-list': {
    title: '5 Kent Golf Courses Worth Adding to Your Bucket List',
    description: 'Five Kent golf courses for your bucket list, from Open Championship hosts at Sandwich and Deal to a clifftop gem at North Foreland.',
    keywords: 'Kent golf courses, best golf courses in Kent, Kent golf bucket list, Royal St George\'s, Royal Cinque Ports, Prince\'s, Littlestone, North Foreland',
    ogType: 'article',
  },
  '/blog/essex-golf-bucket-list': {
    title: '5 Essex Golf Courses Worth Adding to Your Bucket List',
    description: 'Five Essex golf courses worth adding to your bucket list, from Harry Colt\'s Thorndon Park to Henry Cotton\'s first ever design at Abridge.',
    keywords: 'Essex golf courses, best golf courses in Essex, Essex golf bucket list, Thorndon Park, Orsett, Chelmsford, Chigwell, Abridge',
    ogType: 'article',
  },
  '/blog/track-golf-courses-played': {
    title: 'Build Your Golf Bucket List: Track Every Course You\'ve Played | MyBirdieBoard',
    description: 'Turn every round into a pin on your personal golf map. Learn how to track the courses you\'ve played, build a golf bucket list, and keep a lifelong record of your golf travels.',
    keywords: 'golf courses played map, track golf courses played, golf bucket list, golf travel log, golf passport, courses played tracker',
    ogType: 'article',
  },

  // ===== Guide pages =====
  '/guides/how-to-track-golf-scores': {
    title: 'How to Track Golf Scores | MyBirdieBoard',
    description: 'Learn how to track golf scores effectively. Digital tools, apps, and best practices for beginners and pros.',
    keywords: 'how to track golf scores, golf score tracking, golf scorecard, digital golf scorecard',
    ogType: 'article',
  },
  '/guides/golf-handicap-calculator': {
    title: 'Golf Handicap Calculator & Generator | MyBirdieBoard',
    description: 'Free golf handicap generator and calculator. Learn how to calculate your handicap step by step using the official WHS method.',
    keywords: 'golf handicap generator, golf handicap calculator, how to calculate golf handicap, WHS handicap, handicap index, free handicap generator',
    ogType: 'article',
  },
  '/guides/golf-performance-analytics': {
    title: 'Golf Performance Analytics Guide | MyBirdieBoard',
    description: 'Use data to improve your golf game. Learn to analyze stats, identify weaknesses, and track progress.',
    keywords: 'golf performance analytics, golf statistics, strokes gained, golf improvement, golf metrics',
    ogType: 'article',
  },
  '/guides/golf-statistics-tracker': {
    title: 'Golf Statistics Tracker Guide | MyBirdieBoard',
    description: 'Track key golf statistics to improve your game. Fairways, greens in regulation, putts, and more.',
    keywords: 'golf statistics tracker, golf stats, golf metrics, golf performance stats',
    ogType: 'article',
  },
  '/guides/golf-performance-metrics': {
    title: 'The Ultimate Guide to Golf Performance Metrics | MyBirdieBoard',
    description: 'Discover the golf performance metrics that matter most. Learn which stats to track, how to use analytics to lower your scores, and why post-round analysis beats mid-round tracking.',
    keywords: 'golf performance metrics, golf stats to track, golf analytics, golf statistics, greens in regulation, fairways hit, putts per round, scrambling percentage',
    ogType: 'article',
  },
  '/guides/how-to-improve-at-golf-using-data': {
    title: 'How to Improve Your Golf Game Using Data (Not Guesswork) | MyBirdieBoard',
    description: 'Stop relying on feel and start using data to improve at golf. Learn how to review rounds, identify weaknesses from score patterns, and turn stats into focused practice.',
    keywords: 'improve golf using stats, golf data analysis, how to improve at golf, golf improvement tips, golf practice plan, golf performance data',
    ogType: 'article',
  },
  '/guides/post-round-golf-analysis': {
    title: 'Post-Round Golf Analysis: How to Review Your Round Like a Pro | MyBirdieBoard',
    description: 'Learn how to review your golf round after play. A step-by-step guide to post-round analysis that turns every round into a learning opportunity.',
    keywords: 'post round golf analysis, how to review a golf round, golf round review, golf performance review, analyse golf round, golf journal',
    ogType: 'article',
  },
  '/guides/choosing-the-right-golf-score-tracker': {
    title: 'Choosing the Right Golf Score Tracker for Your Playing Style | MyBirdieBoard',
    description: 'Not every golf tracker is built the same. Learn the difference between all-in-one golf platforms and post-round trackers, and find the right fit for how you play.',
    keywords: 'golf score tracker, best golf tracker, golf app comparison, post round golf tracker, distraction free golf, golf score tracking app',
    ogType: 'article',
  },

  // ===== Compare pages =====
  '/compare/best-golf-score-tracking-apps': {
    title: 'Best Golf Score Apps | MyBirdieBoard',
    description: 'Compare the best golf score tracking apps. From GPS-based tools to post-round trackers, find the right app for how you actually play golf.',
    keywords: 'best golf score tracking apps, golf score app, golf tracker app, golf handicap app, golfshake alternative, post round golf tracker',
    ogType: 'article',
  },
};

/**
 * Generate the full HTML meta tag string for a given route path.
 * Used by the SSG `onPageRendered` hook to inject into <head>.
 */
/**
 * Per-course SEO for /courses/<id> routes, generated from the build-time
 * course snapshot so each course page gets its own title, description and
 * self-referencing canonical URL.
 */
function getCourseSEO(routePath: string): RouteSEO | undefined {
  const pageMatch = routePath.match(/^\/courses\/page\/(\d+)$/);
  if (pageMatch) {
    const page = Number(pageMatch[1]);
    return {
      title: `Golf Courses Directory – Page ${page} of ${COURSES_TOTAL_PAGES} | MyBirdieBoard`,
      description: `Browse golf courses (page ${page} of ${COURSES_TOTAL_PAGES}). View course details and scorecards, and track your rounds with MyBirdieBoard.`,
      keywords: 'golf courses, golf course directory, golf scorecards',
    };
  }
  const match = routePath.match(/^\/courses\/(\d+)$/);
  if (!match) return undefined;
  const course = getStaticCourse(match[1]);
  if (!course) return undefined;
  const location = courseLocation(course);
  const displayName = courseDisplayName(course.name);
  return {
    title: courseTitle(course.name),
    description: courseDescription(course.name),
    keywords: `${displayName} golf course${location ? `, golf in ${location}` : ''}, golf scorecard, golf score tracker`,
  };
}

export function generateMetaTagsHTML(routePath: string): string {
  // Normalize: strip trailing slashes (except root) before lookup
  const normalized = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
  const seo = routeSEOMap[normalized] ?? getCourseSEO(normalized);
  if (!seo) return '';

  const normalizedPath = normalized === '/' ? '/' : normalized.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const ogType = seo.ogType || 'website';
  const ogImage = seo.ogImage || OG_IMAGE;

  const tags: string[] = [
    `<title>${seo.title}</title>`,
    `<meta name="description" content="${seo.description}">`,
    `<link rel="canonical" href="${canonicalUrl}">`,
    `<meta property="og:title" content="${seo.title}">`,
    `<meta property="og:description" content="${seo.description}">`,
    `<meta property="og:url" content="${canonicalUrl}">`,
    `<meta property="og:type" content="${ogType}">`,
    `<meta property="og:image" content="${ogImage}">`,
    `<meta property="og:image:alt" content="${seo.title}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${seo.title}">`,
    `<meta name="twitter:description" content="${seo.description}">`,
    `<meta name="twitter:image" content="${ogImage}">`,
    `<meta name="twitter:image:alt" content="${seo.title}">`,
  ];

  if (seo.keywords) {
    tags.push(`<meta name="keywords" content="${seo.keywords}">`);
  }

  return tags.join('\n    ');
}

/**
 * Strip any existing SEO tags from the HTML that would conflict with
 * route-specific tags, then inject the correct ones.
 * This ensures there are never duplicate <title>, description, or OG tags.
 *
 * IMPORTANT: jsdom (used by vite-react-ssg) may reorder HTML attributes,
 * so all regex patterns must be attribute-order-independent.
 */
export function replaceMetaTagsInHTML(routePath: string, html: string): string {
  const metaTags = generateMetaTagsHTML(routePath);
  if (!metaTags) return html;

  let cleaned = html;

  // Remove any existing <title>...</title> (including those with data-rh or other attributes)
  cleaned = cleaned.replace(/<title[^>]*>[^<]*<\/title>/gi, '');

  // Remove existing meta tags we control (name="...")
  // Match <meta ...name="X"...> regardless of attribute order
  const metaNamesToRemove = [
    'description', 'keywords', 'twitter\\:card', 'twitter\\:title',
    'twitter\\:description', 'twitter\\:image', 'twitter\\:image\\:alt',
  ];
  for (const name of metaNamesToRemove) {
    cleaned = cleaned.replace(
      new RegExp(`<meta\\s[^>]*name=["']${name}["'][^>]*\\/?>`, 'gi'),
      ''
    );
  }

  // Remove existing OG property tags we control
  // Match <meta ...property="og:X"...> regardless of attribute order
  const ogPropsToRemove = [
    'og\\:title', 'og\\:description', 'og\\:url', 'og\\:type',
    'og\\:image', 'og\\:image\\:alt', 'article\\:modified_time',
  ];
  for (const prop of ogPropsToRemove) {
    cleaned = cleaned.replace(
      new RegExp(`<meta\\s[^>]*property=["']${prop}["'][^>]*\\/?>`, 'gi'),
      ''
    );
  }

  // Remove existing canonical link (attribute-order-independent)
  cleaned = cleaned.replace(/<link\s[^>]*rel=["']canonical["'][^>]*\/?>/gi, '');

  // Inject route-specific tags after <head>
  cleaned = cleaned.replace(/<head[^>]*>/i, (match) => `${match}\n    ${metaTags}`);

  return cleaned;
}
