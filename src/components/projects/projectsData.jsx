import { FolderGit2, Code, LineChart, ShoppingBag } from 'lucide-react';
import AetheriaMock from './AetheriaMock';
import NovaMock from './NovaMock';
import CryptoMock from './CryptoMock';
import VesselMock from './VesselMock';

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
    title: 'Nova Commerce Hub',
    category: 'fullstack',
    desc: 'High-performance e-commerce platform with checkout baskets, Stripe payment gateways, and client catalog boards.',
    longDesc: 'Nova Commerce Hub is a production-grade e-commerce application equipped with client shopping carts, catalog directories, administrative product tools, and automated checkout pipelines.',
    challenge: 'Architecting safe, high-speed secure checkout workflows and maintaining synchronized inventory states between checkout carts and database values.',
    solution: 'Engineered an offline-first cart manager using Zustand and synced transaction checkout operations securely with MongoDB backends using Stripe webhook triggers.',
    features: [
      'Stripe integration supporting card transactions and apple pay',
      'Admin catalog dashboard tools supporting media inventory',
      'Real-time item count limits with checkout blocks',
      'Client purchase dashboard with billing and invoice receipts'
    ],
    tech: ['React', 'Zustand', 'Node.js', 'MongoDB', 'Stripe'],
    icon: ShoppingBag,
    gradient: 'from-pink-600 to-rose-700',
    github: 'https://github.com/Raneeshkumar',
    demo: 'https://example.com',
    mockComponent: NovaMock,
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
    title: 'Vessel Planner System',
    category: 'frontend',
    desc: 'Interactive drag-and-drop workflow planner for engineering teams, containing sub-task boards and audit trackers.',
    longDesc: 'Vessel is a collaborative project planning system designed for agile developers, featuring drag status columns, priority matrices, assignees, and audit history logs.',
    challenge: 'Structuring drag-and-drop workspace cards without layout shifting or drop lag on mobile browsers.',
    solution: 'Utilized Framer Motion layout transition cards coupled with optimistic status updates on task lists to generate instantaneous task movement feedbacks.',
    features: [
      'Dynamic status lanes supporting task drop migrations',
      'Custom task creator supporting sub-task checks and tags',
      'Automatic activity log audit trail tracking task actions',
      'Team filters listing active users and lane tasks'
    ],
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Lucide Icons'],
    icon: FolderGit2,
    gradient: 'from-purple-600 to-pink-700',
    github: 'https://github.com/Raneeshkumar',
    demo: 'https://example.com',
    mockComponent: VesselMock,
  }
];
