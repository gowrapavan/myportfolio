import { profile } from './profile';
import { orient, siteHost } from '../lib/hosts';

export type ProjectGroup = 'Full Stack' | 'Frontend' | 'AI / Automation' | 'Data' | 'E-commerce';

export type ProjectStatus = 'live' | 'archived' | 'prototype' | 'in-development';

export interface Project {
  id: number;
  slug: string;
  /** Filter tab on the projects section. */
  group: ProjectGroup;
  title: string;
  category: string;
  /** Short text for cards. `description` is the long version for detail pages and the chatbot. */
  summary?: string;
  description: string;
  tech: string[];
  highlights?: string[];
  status?: ProjectStatus;
  featured?: boolean;
  link?: string;
  /** The Vercel copy of `link`. The two swap places when the portfolio is opened on Vercel. */
  mirror?: string;
  github?: string;
  /** Additional repositories that belong to this project, with their role. */
  relatedRepos?: { label: string; url: string }[];
  tags?: string[];
  /** Short name for breadcrumbs. */
  short: string;
  /** Ordered steps of how the system works. Drawn as a diagram: it is the cover when there is no screenshot. Only steps the description already states. */
  flow?: string[];
  /** Card image, 1200px wide WebP in /public/projects/. Without one the card shows a coloured placeholder. */
  image?: string;
}

/**
 * Verified project registry.
 * Every URL below was checked (live site fetched or repository cloned) in the Nov 2026 audit.
 * Do not add a project here until its live URL / repo has been verified.
 */
const registry: Project[] = [
  {
    id: 1,
    slug: 'goal4u',
    short: 'Goal4U',
    group: 'Full Stack',
    summary: 'Football scores, fixtures, tables and a match centre for the major European leagues. React + TypeScript front end with an Express/Netlify API layer.',
    title: 'Goal4U',
    category: 'Full Stack / Data',
    status: 'live',
    featured: true,
    description:
      'A football web app with live scores, fixtures, league tables, top scorers and a match centre for the Premier League, La Liga, Serie A, Bundesliga, Ligue 1, Champions League and Championship. It is a React + TypeScript front end served by an Express/Netlify API layer, and reads its data from a separate pipeline repository (goal4u-data).',
    highlights: [
      'React 19, Vite and TypeScript with server-rendered SEO pages, sitemap generation and IndexNow submission',
      'API hardening: rate limiting, helmet headers, request guards and an in-memory cache',
      'About 50 automated test files covering the API layer, SEO output, caching and match-state logic',
      'The data-service token and address never reach the browser: pictures and data load through the site\'s own server routes, and the build fails if the bundle contains either',
      'Path-traversal fix: every path parameter and query value is checked against an allow-list, and the data fetcher refuses URLs with dot segments before the token is attached',
      'If the data service is asleep, a request with no answer in 10 seconds is repeated against a GitHub copy of the data, and the next minute of requests goes straight to GitHub',
      'Match pages choose their statistics on the server (recorded JSON first, a live API as fallback), say which source was used, and never show a mid-match snapshot as a final result',
      'Match centre with a line-up pitch graphic, shot map sized by expected goals, stats tabs and head-to-head, plus World Cup and Euro tournament pages',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Express', 'Netlify Functions', 'Tailwind CSS'],
    link: 'https://goal4u.netlify.app/',
    mirror: 'https://goal4u.vercel.app/',
    github: 'https://github.com/gowrapavan/goal4u',
    relatedRepos: [{ label: 'Data pipeline (goal4u-data)', url: 'https://github.com/gowrapavan/goal4u-data' }],
    image: '/projects/goal4u.webp',
  },
  {
    id: 10,
    slug: 'getflowersdaily',
    short: 'GetFlowersDaily',
    group: 'E-commerce',
    featured: true,
    summary: 'An online flower shop for Guntur where customers pick a delivery day and time slot, with admin, dispatch and delivery-partner apps built in.',
    title: 'GetFlowersDaily',
    category: 'Full Stack / E-Commerce',
    description:
      'A complete flower shop platform for Guntur, Andhra Pradesh, built around one idea: flowers stay fresh only briefly, so the customer chooses the delivery day and time slot and the shop only accepts orders it can deliver. One codebase serves three groups: customers (storefront, checkout, order tracking), the shop team (an admin workspace with seven staff roles) and delivery partners (a phone work list). Orders are priced on the server, assigned to a delivery partner automatically, and tracked from placement to delivery.',
    flow: [
      'Customer picks a delivery day and a morning, afternoon or evening slot',
      'The server checks the delivery area and recomputes prices, discounts and fees',
      'Stock and the slot are reserved together in one database step',
      'A delivery partner with free capacity is assigned automatically',
      'The partner delivers and confirms on their phone, and the customer is notified',
    ],
    highlights: [
      'Slots can be booked up to 14 days ahead, and only slots a delivery partner can take are offered; guest checkout and saved addresses, wishlist and reviews for signed-in customers',
      'Prices, discounts and fees are recomputed on the server, and each checkout carries an idempotency key so a double tap cannot create two orders',
      'Dispatch: an order goes to the partner with the lowest load for that slot, and late orders appear in an urgent queue for every active partner, locked in the database so two partners cannot take the same one',
      'Admin workspace with seven staff roles, permissions re-checked in the database on every request, and an activity log of sensitive changes',
      'Online payments through Razorpay (confirmations verified on the server) or cash on delivery, GST invoices and credit notes as PDFs, and email updates for every order event',
      'Security: the browser never talks to the database, sessions use httpOnly same-site cookies, passwords are hashed with bcrypt, and sign-in and sensitive endpoints are rate limited',
      'More than 250 unit tests, a suite that runs against a real PostgreSQL database (including two partners racing for one order), and Playwright browser tests',
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase (PostgreSQL)', 'Razorpay', 'Resend', 'Playwright'],
    link: 'https://flowerstoreguntur.netlify.app/',
    mirror: 'https://flowerstoreguntur.vercel.app/',
    github: 'https://github.com/gowrapavan/get-flowers-daily',
    image: '/projects/getflowersdaily-cover.webp',
  },
  {
    id: 2,
    slug: 'goal4u-data',
    short: 'Data',
    flow: ['Scheduled GitHub Action starts a Python worker', 'Worker fetches matches, standings and scorers', 'Output is normalised to JSON', 'JSON is committed to the repository', 'Goal4U reads those files, never the upstream API'],
    group: 'Data',
    summary: 'Scheduled Python workers on GitHub Actions fetch football data and commit it as JSON, so the app never calls upstream APIs directly.',
    title: 'Goal4U Data Pipeline',
    category: 'Backend / Automation',
    status: 'live',
    description:
      'The data infrastructure behind Goal4U. Scheduled Python workers run on GitHub Actions, fetch matches, standings, scorers and team data from the football-data.org API plus supplementary public web sources, and commit normalised JSON files to the repository. The front end reads those files instead of calling upstream APIs directly, so API keys stay server-side and rate limits are absorbed by the pipeline.',
    highlights: [
      '12 GitHub Actions workflows, including 30-minute live-match audits, weekly standings refresh and a yearly full refresh',
      'Concurrency groups so jobs that rewrite the same files never run at once, with push retry and rebase handling',
      'Audit logic that re-fetches only stale, live or postponed matches to stay inside API quotas',
      'Covers 9 competitions (PL, La Liga, Bundesliga, Serie A, Ligue 1, Champions League, Championship, World Cup, Euro)',
      'The files are also served as plain JSON and images through the Gowra API, which caches match-day files for 20 seconds and everything else for 5 minutes',
    ],
    tech: ['Python', 'GitHub Actions', 'Playwright', 'JSON data pipeline', 'football-data.org API'],
    github: 'https://github.com/gowrapavan/goal4u-data',
    relatedRepos: [{ label: 'Goal4U application', url: 'https://github.com/gowrapavan/goal4u' }],
    image: '/projects/goal4u-data.webp',
  },
  {
    id: 11,
    slug: 'gowra-api',
    short: 'API',
    group: 'Data',
    featured: true,
    summary: 'A small personal HTTP service: a keyless TMDB proxy and a football data API, with token access and short caches.',
    title: 'Gowra API',
    category: 'Backend / API',
    status: 'live',
    description:
      'A personal HTTP service (version 2.0.0) with two read-only data APIs. /tmdb forwards requests to The Movie Database v3 API and adds the server\'s key, so front ends can call TMDB without shipping one. /goal4u-data serves football data (matches, standings, scorers, team and player files) and images as plain JSON and image files, with a folder listing endpoint. Both need an access token. Goal4U reads its football data through it.',
    flow: ['An app sends a GET request with its access token', 'The service checks the token and rejects unsafe paths', 'A TMDB request gets the server-side key added; a football file is fetched from its source', 'The response is cached for 20 seconds or 5 minutes', 'The app receives JSON or an image'],
    highlights: [
      'GET-only endpoints with open CORS; the token goes in an Authorization or x-api-key header, or in the URL where headers are not possible',
      'Files that change on match days are cached for 20 seconds, everything else for 5 minutes, and files over 2 MB are not kept in memory',
      'Paths containing .. are rejected, and a path with no extension is read as .json',
      'Human docs at /docs, an OpenAPI spec at /openapi.json, a /health check, and a plain-text /llms.txt written so AI coding assistants can call the API correctly',
      'Runs on a free plan that sleeps when idle, so the first request after a quiet period can take 30 to 50 seconds; the apps that use it are built to wait or fall back',
    ],
    tech: ['REST API', 'TMDB proxy', 'Caching', 'Token auth', 'OpenAPI', 'Render'],
    link: 'https://gowra-api.onrender.com/docs',
    image: '/projects/gowra-api.webp',
  },
  {
    id: 3,
    slug: 'ai-developer-logger',
    short: 'Logger',
    flow: ['Push to main starts a GitHub Action', 'Diff is read from git, redacted and size-limited', 'Groq (Llama 3.1) writes a one-line summary', 'Summary is validated and de-duplicated by commit SHA', 'Stored in Supabase; the public site reads an approved view'],
    group: 'AI / Automation',
    summary: 'Every push to main is summarised by an LLM into a one-line log stored in Supabase. Raw diffs never leave CI.',
    title: 'AI Developer Logger',
    category: 'AI / Automation',
    status: 'live',
        description:
      'Every push to main triggers a GitHub Action that summarises the commit with an LLM and stores a short, public-safe log entry in Supabase. The entries feed the AI Twin chatbot, so it can answer questions about recent work. Raw diffs never leave the CI runner.',
    highlights: [
      'Diff is written to a temp file (no environment-variable transport), size-limited and secret-redacted before it reaches the model',
      'Model output is validated, de-duplicated by commit SHA and retried on transient failures',
      'Public site reads only an approved view of the table, never the raw diff',
    ],
    tech: ['GitHub Actions', 'Node.js', 'Groq (Llama 3.1)', 'Supabase', 'PostgreSQL RLS'],
    github: 'https://github.com/gowrapavan/portfolio-blog',
  },
  {
    id: 4,
    slug: 'ai-twin',
    short: 'Twin',
    flow: ['Browser sends only the conversation', 'Netlify Function validates and rate-limits it', 'Prompt is built on the server from the site\'s own data', 'Groq answers with a server-side key', 'Only the reply goes back to the browser'],
    group: 'AI / Automation',
    summary: 'A portfolio chatbot that answers questions about my work through a server-side function. The API key never reaches the browser.',
    title: 'AI Twin',
    category: 'AI / Full Stack',
    status: 'live',
    featured: true,
    description:
      'A context-aware assistant that answers questions about my profile, projects, posts and recent development activity. The browser talks only to a Netlify Function, which holds the Groq API key, validates input, rate-limits requests and builds the prompt server-side from the same data the site renders.',
    highlights: [
      'No API key in the client bundle; system prompt and retrieved logs stay on the server',
      'Input validation, message and token limits, per-IP rate limiting, graceful error handling',
      'Retrieved log text is treated as untrusted data, not instructions',
    ],
    tech: ['React', 'TypeScript', 'Netlify Functions', 'Groq', 'Gemini (backup)', 'Supabase'],
    github: 'https://github.com/gowrapavan/portfolio-blog',
    image: '/projects/ai-twin.webp',
  },
  {
    id: 5,
    slug: 'gowra-studio',
    short: 'Studio',
    group: 'Frontend',
    summary: 'Next.js site with 14 standalone business website demos: restaurant, clinic, hotel, salon and more.',
    title: 'Gowra Studio',
    category: 'Frontend / UI',
    featured: true,
    description:
      'A Next.js 14 site with two jobs: a marketing and lead-capture site for web design services, and fourteen standalone business website demos (restaurant, clinic, hotel, real estate, salon, fitness and more) that can be shown to prospects.',
    highlights: [
      'Next.js 14 App Router, TypeScript and Tailwind with self-hosted fonts',
      'Each of the fourteen demos has its own type pairing, section composition and corner-radius language, and one country, so address, currency and date formats agree on every page',
      'The studio homepage shows the demos as scaled live iframes at true desktop or phone width, so previews never go stale',
      'A content audit fails on placeholder contact details, invented statistics, star ratings or testimonials; a design audit fails on arbitrary Tailwind values',
      'An image check requests every photo URL and fails on any non-200 response or any image under 800px on its longest edge',
      'The demos are concept builds, not client work, and the sites say so',
    ],
    tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/gowrapavan/gowra-studio',
    image: '/projects/gowra-studio.webp',
  },
  {
    id: 6,
    slug: 'pnp-ecommerce',
    short: 'PNP',
    group: 'E-commerce',
    featured: true,
    summary: 'Full-stack e-commerce for traditional Andhra pickles and snacks, with customer, admin and delivery roles. Built with Ch. Mohith Sankar.',
    title: 'PNP (Pachadlu & Pindivantalu)',
    category: 'Full Stack / E-Commerce',
    status: 'live',
    description:
      'E-commerce platform for traditional Andhra pickles and snacks, built in collaboration with Ch. Mohith Sankar. Uses a three-role access model for customers, admins and delivery staff.',
    tech: ['Next.js', 'Supabase', 'Zustand', 'Tailwind CSS'],
    link: 'https://pnppickles.netlify.app/',
    mirror: 'https://pnppickles.vercel.app/',
    image: '/projects/pnp-ecommerce.webp',
  },
  {
    id: 7,
    slug: 'ziloplay',
    short: 'ZiloPlay',
    group: 'Frontend',
    summary: 'React movie discovery app on the TMDb API with search, category sliders and a PWA setup.',
    title: 'ZiloPlay',
    category: 'Frontend / API',
    description:
      'A React movie discovery app built on the TMDb API with search, category sliders, a personal watchlist and a Continue Watching row. It is an installable PWA, and its API client is built to survive free-tier hosting: it tries a primary proxy server first, fails over to backups, and remembers which server worked.',
    highlights: [
      'TMDb is called through a proxy, so no API key ships in the browser',
      'Active-passive failover: the primary server takes all traffic and backups only wake if it fails, which saves free-tier compute hours',
      'The working server is remembered in localStorage and reset after one hour, so a refresh does not repeat a 15-second wait and traffic drifts back to the primary',
      'A 15-second timeout covers a sleeping Render instance; timeouts and 5xx errors trigger failover, while a 404 is treated as a normal answer',
      'Watchlist and Continue Watching are stored in localStorage with no account, and the most recently watched title moves to the front',
      'JSON-LD structured data and Netlify prerendering give shared links proper posters, descriptions and rich search results',
    ],
    tech: ['React', 'TMDb API', 'Vite', 'PWA'],
    link: 'https://ziloplay.netlify.app',
    mirror: 'https://ziloplay.vercel.app',
    github: 'https://github.com/gowrapavan/ziloplay',
    image: '/projects/ziloplay.webp',
  },
  {
    id: 9,
    slug: 'hand-gesture-recognition',
    short: 'Gesture',
    group: 'AI / Automation',
    summary: 'Academic project: real-time hand gesture recognition with YOLOv5 and OpenCV, trained on a custom dataset.',
    title: 'Hand Gesture Recognition',
    category: 'AI / Computer Vision',
    status: 'archived',
    description:
      'Academic project (2024–2025) building a real-time gesture recognition system with YOLOv5 and OpenCV, including custom dataset training. No public repository.',
    tech: ['Python', 'YOLOv5', 'OpenCV', 'PyTorch'],
    image: '/projects/hand-gesture-recognition.webp',
  },
];

export const projects: Project[] = registry.map((p) => orient(p, siteHost()));

export const featuredProjects = projects.filter((p) => p.featured);

/** Plain-text registry used as chatbot context (server side). */
export const projectsContext = (): string =>
  projects
    .map((p) => {
      const parts = [
        `- ${p.title}${p.status ? ` [${p.status}]` : ''}: ${p.description}`,
        p.highlights?.length ? `  Details: ${p.highlights.slice(0, 3).map((h) => (h.length > 150 ? `${h.slice(0, 147)}...` : h)).join('; ')}` : '',
        `  Tech: ${p.tech.join(', ')}`,
        p.link ? `  Live: ${p.link.startsWith('/') ? profile.links.portfolio + p.link : p.link}` : '',
        p.github ? `  Code: ${p.github}` : '',
        ...(p.relatedRepos ?? []).map((r) => `  Related: ${r.label} ${r.url}`),
      ];
      return parts.filter(Boolean).join('\n');
    })
    .join('\n');
