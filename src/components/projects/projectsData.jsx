import React from 'react';
import { Boxes, Warehouse, Truck, PackageCheck, ShoppingBag, BellRing } from 'lucide-react';

const CymsMock = React.lazy(() => import('./CymsMock'));
const WarehouseHubMock = React.lazy(() => import('./WarehouseHubMock'));
const TransportMock = React.lazy(() => import('./TransportMock'));
const InventoryMock = React.lazy(() => import('./InventoryMock'));
const IceCreamMock = React.lazy(() => import('./IceCreamMock'));
const ReminderMock = React.lazy(() => import('./ReminderMock'));

export const projectsData = [
  {
    id: 1,
    title: 'Container Yard Management System (CYMS)',
    category: 'fullstack',
    desc: 'Cross-platform Container Yard mobile app and web platform with interactive 2D/3D yard visualization and dynamic Google Sheets Excel reporting.',
    longDesc: 'Solely built the complete cross-platform Container Yard mobile application in Ionic Framework alongside smooth, touch-optimized mobile-view web screens, interactive 2D/3D container yard visualization modules, and a dynamic Excel report generation engine using Google Sheets integration.',
    challenge: 'Coordinating real-time container placement, stacking layouts, bay utilization, and multi-container charge calculations across both mobile field devices and desktop operations.',
    solution: 'Engineered interactive 2D/3D yard visualization modules, MongoDB aggregation pipelines, automated email notifications, configurable operational workflows, and role-based screen permissions.',
    features: [
      'Complete Container Yard mobile app in Ionic Framework & Vue.js',
      'Interactive 2D & 3D container yard visualization and bay utilization',
      'Dynamic Excel report generation engine via Google Sheets integration',
      'Automated email alerts, container validations & role-based permissions'
    ],
    tech: ['Vue.js', 'Ionic Framework', 'Node.js', 'Express.js', 'MongoDB', 'Google Sheets API'],
    icon: Boxes,
    gradient: 'from-blue-600 to-indigo-700',
    github: 'https://github.com/antopravin1',
    demo: null,
    mockComponent: CymsMock,
  },
  {
    id: 2,
    title: 'WarehouseHub – E-Commerce Booking Platform',
    category: 'fullstack',
    desc: 'Solo end-to-end e-commerce warehouse booking web application connecting warehouse operators, customers, and administrators.',
    longDesc: 'Independently designed and developed an end-to-end e-commerce warehouse booking platform using Vue.js, Node.js, Express.js, and MongoDB, featuring multi-criteria warehouse search, filtering, and full booking lifecycle management.',
    challenge: 'Streamlining property discovery and booking workflows for three distinct user roles (operators, customers, and admins) on mobile and desktop.',
    solution: 'Built smooth mobile-responsive property listings (capacity, facilities, location, pricing) backed by RESTful APIs and role-based booking management.',
    features: [
      'Multi-criteria warehouse search and dynamic filtering',
      'Mobile-responsive property listings with capacity & pricing details',
      'Complete booking lifecycle management for customers & admins',
      'Role-based access for operators, customers, and administrators'
    ],
    tech: ['Vue.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    icon: Warehouse,
    gradient: 'from-emerald-600 to-teal-700',
    github: 'https://github.com/antopravin1',
    demo: null,
    mockComponent: WarehouseHubMock,
  },
  {
    id: 3,
    title: 'Transport Management System – Fleet UI & 2D Allocation',
    category: 'frontend',
    desc: 'Responsive fleet operations UI featuring an interactive 2D Vehicle Tyre and Battery Allocation module for visual asset tracking.',
    longDesc: 'Developed responsive, mobile-friendly frontend user interfaces for fleet operations, vehicle tracking, and operational data workflows, highlighted by an interactive 2D Vehicle Tyre and Battery Allocation module.',
    challenge: 'Enabling operators to visually assign, monitor, and track individual tyre positions and battery placements across diverse fleet vehicles.',
    solution: 'Designed and built an interactive 2D asset allocation interface with intuitive position mapping and mobile-friendly operational workflows.',
    features: [
      'Interactive 2D Vehicle Tyre and Battery Allocation UI',
      'Visual tyre position and battery placement monitoring',
      'Responsive, mobile-friendly fleet operations screens',
      'Streamlined vehicle tracking and operational data workflows'
    ],
    tech: ['Vue.js', 'JavaScript', 'HTML5', 'CSS3', 'Figma'],
    icon: Truck,
    gradient: 'from-amber-500 to-orange-600',
    github: 'https://github.com/antopravin1',
    demo: null,
    mockComponent: TransportMock,
  },
  {
    id: 4,
    title: 'Inventory Management & Enterprise Business Apps',
    category: 'fullstack',
    desc: 'Stock tracking, master data management, and reporting modules across Inventory, CFS, SMTR, and Payroll Management systems.',
    longDesc: 'Contributed stock tracking modules, master data management, operational workflows, and reporting features to the Inventory Management platform, while supporting CFS, SMTR, and Payroll Management with role-based controls and early FastAPI services.',
    challenge: 'Maintaining consistent role-based user controls, rapid feature delivery, and production stability across multiple enterprise business domains.',
    solution: 'Delivered modular workflows, early-stage FastAPI endpoints, Figma UI wireframes, and production issue resolution across interconnected systems.',
    features: [
      'Stock tracking modules & master data management',
      'Support for CFS, SMTR, and Payroll Management platforms',
      'Role-based user controls & configurable operational workflows',
      'Early-stage FastAPI services & Figma UI wireframes'
    ],
    tech: ['Vue.js', 'Node.js', 'MongoDB', 'FastAPI', 'Figma'],
    icon: PackageCheck,
    gradient: 'from-purple-600 to-indigo-700',
    github: 'https://github.com/antopravin1',
    demo: null,
    mockComponent: InventoryMock,
  },
  {
    id: 5,
    title: 'Web-Based Ice Cream Ordering System',
    category: 'fullstack',
    desc: 'Full-stack online ordering web application built with Python & Django, approved as both Internship Deliverable and MCA Final Year Project.',
    longDesc: 'Developed a full-stack online ordering web application using Python, Django, HTML5, CSS3, JavaScript, and Bootstrap featuring product catalog management, user authentication, shopping cart, and order-status tracking.',
    challenge: 'Delivering a complete, production-structured e-commerce ordering workflow with clean admin management within the internship timeline.',
    solution: 'Implemented complete CRUD operations via Django Admin and custom views with responsive Bootstrap UI and end-to-end cart and order tracking.',
    features: [
      'Product catalog management & responsive Bootstrap UI',
      'User authentication & shopping cart workflow',
      'Real-time order-status tracking & Django Admin CRUD',
      'Approved as Internship Deliverable & MCA Final Year Project'
    ],
    tech: ['Python', 'Django', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    icon: ShoppingBag,
    gradient: 'from-pink-600 to-rose-700',
    github: 'https://github.com/antopravin1',
    demo: null,
    mockComponent: IceCreamMock,
  },
  {
    id: 6,
    title: 'Email & WhatsApp Due Reminder System',
    category: 'fullstack',
    desc: 'Automated student payment due reminder web application integrating automated email notifications and WhatsApp Cloud API.',
    longDesc: 'Built an automated student payment due reminder web application using Python and Django to manage student records, course enrollments, and payment schedules with timely multi-channel payment alerts.',
    challenge: 'Ensuring timely, reliable payment due notifications across both email and WhatsApp while keeping student and enrollment records synchronized.',
    solution: 'Integrated automated email notifications and the WhatsApp Cloud API with full Django CRUD functionality for schedules and enrollments.',
    features: [
      'Student records, course enrollments & payment schedule tracking',
      'Automated email notification workflows',
      'WhatsApp Cloud API integration for instant payment alerts',
      'Full CRUD functionality powered by Python & Django'
    ],
    tech: ['Python', 'Django', 'WhatsApp Cloud API', 'MySQL', 'Bootstrap'],
    icon: BellRing,
    gradient: 'from-cyan-500 to-emerald-600',
    github: 'https://github.com/antopravin1',
    demo: null,
    mockComponent: ReminderMock,
  }
];
