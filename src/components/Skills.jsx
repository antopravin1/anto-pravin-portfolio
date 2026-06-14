import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Server, Database, Wrench } from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Tech' },
    { id: 'frontend', label: 'Frontend', icon: Code2 },
    { id: 'backend', label: 'Backend', icon: Server },
    { id: 'database', label: 'Database & Cloud', icon: Database },
    { id: 'tools', label: 'Tools', icon: Wrench },
  ];

  const skillData = [
    // Frontend
    { name: 'React', category: 'frontend', level: 90 },
    { name: 'JavaScript (ES6+)', category: 'frontend', level: 92 },
    { name: 'Tailwind CSS', category: 'frontend', level: 95 },
    { name: 'HTML5 & CSS3', category: 'frontend', level: 95 },
    { name: 'TypeScript', category: 'frontend', level: 80 },
    { name: 'Framer Motion', category: 'frontend', level: 85 },
    
    // Backend
    { name: 'Node.js', category: 'backend', level: 88 },
    { name: 'Express.js', category: 'backend', level: 90 },
    { name: 'REST APIs', category: 'backend', level: 92 },
    { name: 'GraphQL', category: 'backend', level: 78 },
    { name: 'Socket.io', category: 'backend', level: 75 },

    // Database & Cloud
    { name: 'MongoDB', category: 'database', level: 86 },
    { name: 'PostgreSQL', category: 'database', level: 80 },
    { name: 'Firebase', category: 'database', level: 85 },
    { name: 'Docker', category: 'database', level: 70 },
    { name: 'AWS (S3/EC2)', category: 'database', level: 68 },

    // Tools
    { name: 'Git & GitHub', category: 'tools', level: 90 },
    { name: 'Postman', category: 'tools', level: 88 },
    { name: 'Figma (Design)', category: 'tools', level: 75 },
    { name: 'VS Code', category: 'tools', level: 95 },
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skillData 
    : skillData.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="py-20 bg-bg-primary relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent-hover/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight"
          >
            My Tech Stack
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-accent mx-auto mt-4 rounded-full"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-text-secondary mt-4 text-base sm:text-lg"
          >
            I leverage modern libraries and developer workflows to create performant, responsive web apps.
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
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-bg-secondary border border-border-custom/50 p-5 rounded-xl flex flex-col justify-between shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-display font-bold text-sm sm:text-base text-text-primary">{skill.name}</span>
                  <span className="font-mono text-xs font-semibold text-accent">{skill.level}%</span>
                </div>
                
                {/* Progress Bar Container */}
                <div className="w-full h-2 bg-bg-tertiary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                    className="h-full bg-gradient-accent rounded-full shadow-[0_0_8px_var(--glow-color)]"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
