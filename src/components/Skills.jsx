import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Server, Database, Wrench } from 'lucide-react';
import {
  ReactIcon,
  JavaScriptIcon,
  TypeScriptIcon,
  TailwindIcon,
  HtmlCssIcon,
  FramerMotionIcon,
  NodeIcon,
  ExpressIcon,
  RestApiIcon,
  GraphQLIcon,
  SocketIoIcon,
  MongoIcon,
  PostgresIcon,
  FirebaseIcon,
  DockerIcon,
  AwsIcon,
  GitIcon,
  PostmanIcon,
  FigmaIcon,
  VsCodeIcon
} from './BrandIcons';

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
    { name: 'React', category: 'frontend', icon: ReactIcon, color: '#61dafb' },
    { name: 'JavaScript (ES6+)', category: 'frontend', icon: JavaScriptIcon, color: '#f7df1e' },
    { name: 'Tailwind CSS', category: 'frontend', icon: TailwindIcon, color: '#38bdf8' },
    { name: 'HTML5 & CSS3', category: 'frontend', icon: HtmlCssIcon, color: '#ef652a' },
    { name: 'TypeScript', category: 'frontend', icon: TypeScriptIcon, color: '#3178c6' },
    { name: 'Framer Motion', category: 'frontend', icon: FramerMotionIcon, color: '#ff00c8' },
    
    // Backend
    { name: 'Node.js', category: 'backend', icon: NodeIcon, color: '#339933' },
    { name: 'Express.js', category: 'backend', icon: ExpressIcon, color: '#60a5fa' },
    { name: 'REST APIs', category: 'backend', icon: RestApiIcon, color: '#3b82f6' },
    { name: 'GraphQL', category: 'backend', icon: GraphQLIcon, color: '#e10098' },
    { name: 'Socket.io', category: 'backend', icon: SocketIoIcon, color: '#ffffff' },

    // Database & Cloud
    { name: 'MongoDB', category: 'database', icon: MongoIcon, color: '#47a248' },
    { name: 'PostgreSQL', category: 'database', icon: PostgresIcon, color: '#336791' },
    { name: 'Firebase', category: 'database', icon: FirebaseIcon, color: '#f57c00' },
    { name: 'Docker', category: 'database', icon: DockerIcon, color: '#2496ed' },
    { name: 'AWS (S3/EC2)', category: 'database', icon: AwsIcon, color: '#ff9900' },

    // Tools
    { name: 'Git & GitHub', category: 'tools', icon: GitIcon, color: '#f05032' },
    { name: 'Postman', category: 'tools', icon: PostmanIcon, color: '#ff6c37' },
    { name: 'Figma (Design)', category: 'tools', icon: FigmaIcon, color: '#a259ff' },
    { name: 'VS Code', category: 'tools', icon: VsCodeIcon, color: '#007acc' },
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
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ 
                    y: -6, 
                    scale: 1.03,
                    borderColor: `${skill.color}60`
                  }}
                  className="group relative bg-bg-secondary/40 backdrop-blur-md border border-border-custom/30 p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm cursor-default overflow-hidden transition-all duration-300"
                >
                  {/* Dynamic Radial Glow on hover */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10 blur-xl"
                    style={{
                      background: `radial-gradient(circle at center, ${skill.color}15 0%, transparent 70%)`
                    }}
                  />
                  
                  {/* Icon Container with subtle background that glows on hover */}
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center bg-bg-primary border border-border-custom/50 mb-4 transition-all duration-300 group-hover:scale-105 group-hover:bg-bg-primary/80"
                    style={{
                      borderColor: 'var(--border-color)',
                    }}
                  >
                    <IconComponent size={34} className="transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  
                  {/* Skill Name */}
                  <span className="font-display font-semibold text-sm sm:text-base text-text-primary group-hover:text-text-primary transition-colors duration-300">
                    {skill.name}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
