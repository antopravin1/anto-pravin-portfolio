import React from 'react';
import { FolderGit2, Code, LineChart, ShoppingBag, Lock, Palette } from 'lucide-react';

const AetheriaMock = React.lazy(() => import('./AetheriaMock'));
const OzzonMock = React.lazy(() => import('./OzzonMock'));
const CryptoMock = React.lazy(() => import('./CryptoMock'));
const ModernMakersMock = React.lazy(() => import('./ModernMakersMock'));

export const projectsData = [
  {
    id: 1,
    title: 'Aetheria Cloud Dashboard',
    category: 'fullstack',
    desc: 'Real-time server analytics dashboard displaying active queries, CPU load indicators, and database logs.',
    longDesc: 'Aetheria is a high-performance cloud monitoring portal designed for large-scale enterprise server clusters. It processes server health metrics, running database transactions, and streaming network log logs in real-time, feeding insights into rich, performant UI dashboards.',
    challenge: 'Handling high-frequency incoming data streams (hundreds of stats per second) without lagging the React browser thread or triggering wasteful re-renders.',
    solution: 'Implemented reactive data buffering and throttled layouts. Built modular UI states coupled with raw HTML charting canvases and persistent WebSockets.',
    features: [
      'Real-time CPU & Query metric tracking via WebSockets',
      'Virtual log listing showing thousands of records fluidly',
      'Custom thresholds with automated system error alerts',
      'Interactive request spike testing console simulation'
    ],
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Socket.io', 'Chart.js'],
    icon: LineChart,
    gradient: 'from-blue-600 to-indigo-700',
    github: 'https://github.com/Raneeshkumar',
    demo: 'https://example.com',
    mockComponent: AetheriaMock,
  },
  {
    id: 2,
    title: 'OZZON Access Portal',
    category: 'fullstack',
    desc: 'Secure client portal and administrative gateway for custom container space designs.',
    longDesc: 'OZZON Access Portal is a secure dashboard gateway designed for staff and clients. It provides centralized login validation to manage active container projects, design assets, and order logistics.',
    challenge: 'Implementing encrypted session validation and secure role-based credentials management.',
    solution: 'Engineered a secure React-based validation interface backed by persistent token checks and SQL schemas.',
    features: [
      'Secure credentials authorization',
      'Administrative access dashboard',
      'Project progress order tracking',
      'Centralized document storage gateway'
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Admin Security', 'SQL'],
    icon: Lock,
    gradient: 'from-pink-600 to-rose-700',
    github: null,
    demo: 'https://www.ozzon.online/',
    mockComponent: OzzonMock,
  },
  {
    id: 3,
    title: 'Crypto Pulse Tracker',
    category: 'frontend',
    desc: 'Live cryptocurrency metrics tracking dashboard pulling live exchange logs and rendering sparkline trails.',
    longDesc: 'Crypto Pulse is a cryptocurrency aggregator portal pulling live exchange transactions. It offers client charts, dynamic pricing metrics, conversion calculators, and custom coin watchlists.',
    challenge: 'Parsing high-frequency WebSocket pricing streams while maintaining smooth canvas sparkline animations.',
    solution: 'Created data throttling hooks and memoized charting nodes, running calculations in Web Worker threads to keep React core animation frames fluid.',
    features: [
      'Pulsing color price tickers matching live trade movements',
      'Conversion calculator supporting over 50 global fiat tokens',
      'Custom client watchlists saving coin records locally',
      'Framer Motion layout transitions tracking chart metrics'
    ],
    tech: ['React', 'Framer Motion', 'Tailwind CSS', 'API Integration'],
    icon: Code,
    gradient: 'from-cyan-500 to-emerald-600',
    github: 'https://github.com/Raneeshkumar',
    demo: 'https://example.com',
    mockComponent: CryptoMock,
  },
  {
    id: 4,
    title: 'Modern Makers',
    category: 'frontend',
    desc: 'Premium construction drawings, 3D home blueprints, and interior layouts catalog.',
    longDesc: 'Modern Makers is a premium construction, architectural blueprinting, and interior design portfolio. It showcases customized 3D house configurations, space planning, and renovation services.',
    challenge: 'Optimizing high-definition graphics and 3D architectural drawing galleries for fast load times.',
    solution: 'Engineered a lazy-loaded image grid coupled with pre-rendered layouts and fluid interactive transitions.',
    features: [
      'Interactive 3D blueprint plans',
      'High-definition interior galleries',
      'Custom construction request guides',
      'Dynamic space estimation logs'
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Media CDN'],
    icon: Palette,
    gradient: 'from-purple-600 to-pink-700',
    github: null,
    demo: 'https://modernmakers.online/',
    mockComponent: ModernMakersMock,
  }
];
