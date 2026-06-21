/**
 * packageAnalyzer.js
 * Safely parses and analyzes package.json content to detect
 * frameworks, libraries, and tools. Returns detected items
 * and a suggested tech stack string.
 */

/**
 * Library detection map: package name substring → display label
 */
const LIBRARY_DETECTORS = [
  // Frameworks
  { match: 'react', label: 'React', category: 'framework' },
  { match: 'next', label: 'Next.js', category: 'framework' },
  { match: 'vue', label: 'Vue.js', category: 'framework' },
  { match: 'nuxt', label: 'Nuxt.js', category: 'framework' },
  { match: 'svelte', label: 'Svelte', category: 'framework' },
  { match: 'angular', label: 'Angular', category: 'framework' },
  { match: 'express', label: 'Express.js', category: 'backend' },
  { match: 'fastify', label: 'Fastify', category: 'backend' },
  { match: 'koa', label: 'Koa.js', category: 'backend' },
  { match: 'hapi', label: 'Hapi.js', category: 'backend' },
  { match: 'nestjs', label: 'NestJS', category: 'backend' },

  // Build tools
  { match: 'vite', label: 'Vite', category: 'tooling' },
  { match: 'webpack', label: 'Webpack', category: 'tooling' },
  { match: 'parcel', label: 'Parcel', category: 'tooling' },
  { match: 'rollup', label: 'Rollup', category: 'tooling' },
  { match: 'esbuild', label: 'esbuild', category: 'tooling' },
  { match: 'turbopack', label: 'Turbopack', category: 'tooling' },

  // Languages / Typing
  { match: 'typescript', label: 'TypeScript', category: 'language' },

  // CSS / Styling
  { match: 'tailwindcss', label: 'Tailwind CSS', category: 'styling' },
  { match: 'sass', label: 'Sass/SCSS', category: 'styling' },
  { match: 'styled-components', label: 'Styled Components', category: 'styling' },
  { match: '@emotion', label: 'Emotion CSS', category: 'styling' },
  { match: 'bootstrap', label: 'Bootstrap', category: 'styling' },
  { match: 'chakra-ui', label: 'Chakra UI', category: 'styling' },
  { match: '@mui', label: 'Material UI', category: 'styling' },
  { match: 'antd', label: 'Ant Design', category: 'styling' },

  // Database / ORM
  { match: 'mongoose', label: 'MongoDB + Mongoose', category: 'database' },
  { match: 'mongodb', label: 'MongoDB', category: 'database' },
  { match: 'prisma', label: 'Prisma ORM', category: 'database' },
  { match: 'sequelize', label: 'Sequelize', category: 'database' },
  { match: 'typeorm', label: 'TypeORM', category: 'database' },
  { match: 'pg', label: 'PostgreSQL', category: 'database' },
  { match: 'mysql2', label: 'MySQL', category: 'database' },
  { match: 'redis', label: 'Redis', category: 'database' },
  { match: 'sqlite', label: 'SQLite', category: 'database' },

  // Auth
  { match: 'jsonwebtoken', label: 'JWT Authentication', category: 'auth' },
  { match: 'passport', label: 'Passport.js', category: 'auth' },
  { match: 'next-auth', label: 'NextAuth.js', category: 'auth' },
  { match: 'clerk', label: 'Clerk Auth', category: 'auth' },
  { match: 'firebase', label: 'Firebase', category: 'auth' },
  { match: 'supabase', label: 'Supabase', category: 'auth' },

  // State management
  { match: 'redux', label: 'Redux', category: 'state' },
  { match: 'zustand', label: 'Zustand', category: 'state' },
  { match: 'jotai', label: 'Jotai', category: 'state' },
  { match: 'recoil', label: 'Recoil', category: 'state' },
  { match: 'mobx', label: 'MobX', category: 'state' },
  { match: '@tanstack/react-query', label: 'TanStack Query', category: 'state' },

  // Testing
  { match: 'jest', label: 'Jest', category: 'testing' },
  { match: 'vitest', label: 'Vitest', category: 'testing' },
  { match: 'cypress', label: 'Cypress', category: 'testing' },
  { match: '@testing-library', label: 'Testing Library', category: 'testing' },
  { match: 'playwright', label: 'Playwright', category: 'testing' },

  // HTTP / Data fetching
  { match: 'axios', label: 'Axios', category: 'http' },
  { match: 'swr', label: 'SWR', category: 'http' },
  { match: 'graphql', label: 'GraphQL', category: 'http' },
  { match: 'apollo', label: 'Apollo Client', category: 'http' },
  { match: 'socket.io', label: 'Socket.IO', category: 'http' },

  // Misc
  { match: 'react-router', label: 'React Router', category: 'routing' },
  { match: 'react-hook-form', label: 'React Hook Form', category: 'forms' },
  { match: 'zod', label: 'Zod Validation', category: 'forms' },
  { match: 'yup', label: 'Yup Validation', category: 'forms' },
  { match: 'lodash', label: 'Lodash', category: 'utility' },
  { match: 'date-fns', label: 'date-fns', category: 'utility' },
  { match: 'dayjs', label: 'Day.js', category: 'utility' },
  { match: 'framer-motion', label: 'Framer Motion', category: 'animation' },
  { match: 'gsap', label: 'GSAP', category: 'animation' },
  { match: 'three', label: 'Three.js', category: 'graphics' },
  { match: 'chart.js', label: 'Chart.js', category: 'charts' },
  { match: 'recharts', label: 'Recharts', category: 'charts' },
  { match: 'stripe', label: 'Stripe', category: 'payments' },
  { match: 'dotenv', label: 'dotenv', category: 'config' },
  { match: 'nodemailer', label: 'Nodemailer', category: 'email' },
  { match: 'sharp', label: 'Sharp (image processing)', category: 'media' },
  { match: 'multer', label: 'Multer', category: 'media' },
];

/**
 * Analyzes a package.json string and returns detected libraries.
 * Never throws — all errors are returned in the `error` field.
 *
 * @param {string} jsonString - Raw package.json content
 * @returns {{ detected: Array<{label: string, category: string}>, techStack: string, error: string|null, packageName: string, version: string }}
 */
export function analyzePackageJson(jsonString) {
  if (!jsonString || !jsonString.trim()) {
    return {
      detected: [],
      techStack: '',
      error: null,
      packageName: '',
      version: '',
    };
  }

  let parsed;
  try {
    parsed = JSON.parse(jsonString);
  } catch (e) {
    return {
      detected: [],
      techStack: '',
      error: 'Invalid JSON: ' + (e.message || 'Could not parse package.json'),
      packageName: '',
      version: '',
    };
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return {
      detected: [],
      techStack: '',
      error: 'Invalid package.json: root must be an object.',
      packageName: '',
      version: '',
    };
  }

  // Gather all dependency keys
  const allDeps = {
    ...((parsed.dependencies && typeof parsed.dependencies === 'object') ? parsed.dependencies : {}),
    ...((parsed.devDependencies && typeof parsed.devDependencies === 'object') ? parsed.devDependencies : {}),
    ...((parsed.peerDependencies && typeof parsed.peerDependencies === 'object') ? parsed.peerDependencies : {}),
  };

  const depKeys = Object.keys(allDeps).map((k) => k.toLowerCase());

  // Detect matching libraries (deduplicate by label)
  const seenLabels = new Set();
  const detected = [];

  for (const detector of LIBRARY_DETECTORS) {
    const matchLower = detector.match.toLowerCase();
    const isMatch = depKeys.some((dep) => dep.includes(matchLower));
    if (isMatch && !seenLabels.has(detector.label)) {
      seenLabels.add(detector.label);
      detected.push({ label: detector.label, category: detector.category });
    }
  }

  // Check scripts for extra clues
  const scripts = parsed.scripts && typeof parsed.scripts === 'object' ? parsed.scripts : {};
  const scriptValues = Object.values(scripts).join(' ').toLowerCase();
  if (scriptValues.includes('node') && !seenLabels.has('Node.js')) {
    detected.push({ label: 'Node.js', category: 'runtime' });
    seenLabels.add('Node.js');
  }

  // Build tech stack string
  const techStack = detected.map((d) => d.label).join(', ');

  const packageName = typeof parsed.name === 'string' ? parsed.name : '';
  const version = typeof parsed.version === 'string' ? parsed.version : '';

  return {
    detected,
    techStack,
    error: null,
    packageName,
    version,
  };
}

/**
 * Returns a display-friendly category label
 * @param {string} category
 * @returns {string}
 */
export function getCategoryLabel(category) {
  const labels = {
    framework: '⚛️ Framework',
    backend: '🖥️ Backend',
    tooling: '🔧 Build Tool',
    language: '📝 Language',
    styling: '🎨 Styling',
    database: '🗄️ Database',
    auth: '🔐 Auth',
    state: '📦 State',
    testing: '🧪 Testing',
    http: '🌐 HTTP',
    routing: '🛣️ Routing',
    forms: '📋 Forms',
    utility: '🔨 Utility',
    animation: '✨ Animation',
    graphics: '🎮 Graphics',
    charts: '📊 Charts',
    payments: '💳 Payments',
    config: '⚙️ Config',
    email: '📧 Email',
    media: '🖼️ Media',
    runtime: '⚡ Runtime',
  };
  return labels[category] || '📦 Library';
}
