import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Server, Database, Wrench, Globe, ShieldCheck, Play, Sparkles } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All Tech' },
  { id: 'Frontend', label: 'Frontend', icon: Code2 },
  { id: 'Backend', label: 'Backend', icon: Server },
  { id: 'Database & App', label: 'Database & App', icon: Database },
  { id: 'Tools', label: 'Tools', icon: Wrench },
];

const techItems = [
  // Frontend
  {
    name: 'Vue.js',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
    color: '#41b883',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    color: '#f7df1e',
  },
  {
    name: 'HTML5 & CSS3',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    color: '#ef652a',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
    color: '#38bdf8',
  },
  {
    name: 'Bootstrap',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
    color: '#7952b3',
  },
  {
    name: 'Three.js',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg',
    color: '#64748b',
    invertInDark: true,
  },

  // Backend
  {
    name: 'Node.js',
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    color: '#339933',
  },
  {
    name: 'Express.js',
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    color: '#60a5fa',
    invertInDark: true,
  },
  {
    name: 'Python',
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    color: '#3776ab',
  },
  {
    name: 'Django',
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg',
    color: '#092e20',
    invertInDark: true,
  },
  {
    name: 'FastAPI',
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
    color: '#05998b',
  },
  {
    name: 'RESTful APIs',
    category: 'Backend',
    fallbackIcon: <Globe size={26} className="text-blue-600" />,
    color: '#2563eb',
  },
  {
    name: 'Auth & RBAC',
    category: 'Backend',
    fallbackIcon: <ShieldCheck size={28} className="text-blue-500" />,
    color: '#3b82f6',
  },

  // Database & App
  {
    name: 'MongoDB',
    category: 'Database & App',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    color: '#47a248',
  },
  {
    name: 'MySQL',
    category: 'Database & App',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    color: '#00758f',
  },
  {
    name: 'Ionic Framework',
    category: 'Database & App',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ionic/ionic-original.svg',
    color: '#3880ff',
  },
  {
    name: 'Play Console',
    category: 'Database & App',
    fallbackIcon: <Play size={26} className="text-emerald-600 fill-emerald-500/20" />,
    color: '#34a853',
  },

  // Tools
  {
    name: 'Git & GitHub',
    category: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    color: '#f05032',
    invertInDark: true,
  },
  {
    name: 'Figma',
    category: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
    color: '#a259ff',
  },
  {
    name: 'Swagger',
    category: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg',
    color: '#85ea2d',
  },
  {
    name: 'VS Code',
    category: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
    color: '#007acc',
  },
  {
    name: 'Antigravity & Claude',
    category: 'Tools',
    fallbackIcon: <Sparkles size={26} className="text-violet-500" />,
    color: '#8b5cf6',
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills =
    activeCategory === 'all'
      ? techItems
      : techItems.filter((item) => item.category === activeCategory);

  return (
    <section id="skills" className="py-20 bg-bg-primary relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent-hover/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight"
          >
            My Tech Stack
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="h-1 bg-gradient-accent mx-auto mt-4 rounded-full"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-text-secondary mt-4 text-base sm:text-lg"
          >
            I leverage modern web, cross-platform mobile, and backend technologies to build scalable enterprise applications.
          </motion.p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold tracking-wide border rounded-full transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-accent border-accent-start text-white shadow-md shadow-accent/25'
                    : 'bg-bg-secondary border-border-custom text-text-secondary hover:text-text-primary hover:border-accent-start/40'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 22, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.12 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{
                  y: -6,
                  scale: 1.03,
                  borderColor: `${skill.color}60`,
                }}
                className="group relative luxury-card p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-default overflow-hidden"
              >
                {/* Dynamic Radial Glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10 blur-xl"
                  style={{
                    background: `radial-gradient(circle at center, ${skill.color}15 0%, transparent 70%)`,
                  }}
                />

                {/* Icon Container */}
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-bg-primary border border-border-custom/60 mb-4 transition-all duration-300 group-hover:scale-105 group-hover:bg-bg-primary/80">
                  {skill.icon ? (
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      loading="lazy"
                      className={`w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-110 ${
                        skill.invertInDark ? 'dark-mode-invert' : ''
                      }`}
                    />
                  ) : (
                    <span className="transition-transform duration-300 group-hover:scale-110">
                      {skill.fallbackIcon}
                    </span>
                  )}
                </div>

                {/* Skill Name */}
                <span className="font-display font-semibold text-sm sm:text-base text-text-primary transition-colors duration-300">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
