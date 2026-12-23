import React from 'react';
import { Briefcase, GraduationCap, Calendar, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Experience() {
  const timelineData = [
    {
      type: 'work',
      role: 'Full Stack Developer',
      company: 'Logic Technologies - Tuticorin',
      date: 'Oct 2025 - Present',
      desc: 'Developing enterprise logistics, container yard, warehouse booking, transport, and inventory platforms using Vue.js, Ionic, Node.js, Express.js, and MongoDB. Solely built the Container Yard mobile app, 2D/3D yard visualization, and Google Sheets Excel reporting engine.',
    },
    {
      type: 'intern',
      role: 'Full Stack Developer Intern (3 Months)',
      company: 'App Innovation Technologies',
      date: 'Apr 2025 - Jul 2025',
      desc: 'Developed dynamic full-stack web apps with Python, Django, HTML5, CSS3, JavaScript, and Bootstrap. Built the Web-Based Ice Cream Ordering System and contributed features and bug fixes to Leadgen, Partake Food, Deconstruct, and Zouk.',
    },
    {
      type: 'college',
      role: 'Master of Computer Applications (MCA)',
      company: 'Kamaraj College - Tuticorin',
      date: '2023 - 2025',
      desc: 'Completed postgraduate studies in Computer Applications with a focus on full-stack web engineering, delivering the Web-Based Ice Cream Ordering System as the MCA Final Year Project.',
    },
    {
      type: 'college',
      role: 'Bachelor of Science in Computer Science (B.Sc. CS)',
      company: 'Manonmaniam Sundaranar University',
      date: '2020 - 2023',
      desc: 'Built strong foundational expertise in computer science, programming, data structures, database management systems, and software development.',
    },
    {
      type: 'strength',
      role: 'Enterprise Domains & Ownership',
      company: 'Logistics, Yard & ERP Systems',
      date: '1.6+ Years',
      desc: 'Proven end-to-end ownership across Container Yard (CYMS), WarehouseHub, Transport Fleet UI, Inventory Management, CFS, SMTR, and Payroll platforms with role-based access control.',
    },
    {
      type: 'strength',
      role: 'Core Competencies',
      company: 'Problem Solving & Delivery',
      date: 'Production Ready',
      desc: 'Problem Solving, Analytical Thinking, Ownership & Accountability, Adaptability, Team Collaboration, Quick Learning, Attention to Detail, and Time Management.',
    },
  ];

  return (
    <section id="experience" className="py-20 bg-bg-secondary relative overflow-hidden select-none">
      {/* Decorative Blur Blob */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight"
          >
            My Journey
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
            A symmetric parallel view of my professional industry experience, college degrees, and core engineering competencies.
          </motion.p>
        </div>

        {/* Three Column Side-by-Side Timeline Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          
          {/* Column 1: Work Experience & Internships */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="p-2.5 rounded-xl bg-accent-muted text-accent-start border border-accent-start/20">
                <Briefcase className="w-5 h-5" />
              </span>
              <h3 className="font-display font-extrabold text-lg sm:text-xl text-text-primary tracking-tight">
                Work Experience
              </h3>
            </div>
            
            <div className="relative border-l border-border-custom ml-3 sm:ml-4 pl-6 sm:pl-7 space-y-6">
              {/* Vertical Glowing Line */}
              <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-accent-start via-accent-end to-transparent" />
              
              {timelineData
                .filter((item) => item.type === 'work' || item.type === 'intern')
                .map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 24, x: -12 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="relative text-left animate-gpu"
                  >
                    {/* Node Icon */}
                    <span className="absolute -left-[36px] sm:-left-[42px] top-1 flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-bg-secondary border-2 border-accent-start text-accent-start shadow-md shadow-accent/20 z-10">
                      <Briefcase className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                    
                    {/* Content Card */}
                    <motion.div
                      whileHover={{ y: -4, x: 4 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="luxury-card p-5 rounded-2xl cursor-default"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                        <span className="inline-block px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-accent-start bg-accent-muted border border-accent-start/20 rounded-md">
                          {item.type === 'work' ? 'Work' : 'Internship'}
                        </span>
                        <span className="text-[10px] font-semibold text-text-secondary flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </span>
                      </div>
                      
                      <h4 className="font-display font-extrabold text-sm sm:text-base text-text-primary leading-tight">
                        {item.role}
                      </h4>
                      <h5 className="font-semibold text-[11px] text-text-secondary mt-0.5">
                        {item.company}
                      </h5>
                      <p className="text-text-secondary text-xs leading-relaxed mt-2 pt-2 border-t border-border-custom/50">
                        {item.desc}
                      </p>
                    </motion.div>
                  </motion.div>
                ))}
            </div>
          </div>
          
          {/* Column 2: College Education */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="p-2.5 rounded-xl bg-accent-muted text-accent-start border border-accent-start/20">
                <GraduationCap className="w-5 h-5" />
              </span>
              <h3 className="font-display font-extrabold text-lg sm:text-xl text-text-primary tracking-tight">
                College Education
              </h3>
            </div>
            
            <div className="relative border-l border-border-custom ml-3 sm:ml-4 pl-6 sm:pl-7 space-y-6">
              {/* Vertical Glowing Line */}
              <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-accent-start via-accent-end to-transparent" />
              
              {timelineData
                .filter((item) => item.type === 'college')
                .map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 24, x: -12 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="relative text-left animate-gpu"
                  >
                    {/* Node Icon */}
                    <span className="absolute -left-[36px] sm:-left-[42px] top-1 flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-bg-secondary border-2 border-accent-start text-accent-start shadow-md shadow-accent/20 z-10">
                      <GraduationCap className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                    
                    {/* Content Card */}
                    <motion.div
                      whileHover={{ y: -4, x: 4 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="luxury-card p-5 rounded-2xl cursor-default"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                        <span className="inline-block px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-accent-start bg-accent-muted border border-accent-start/20 rounded-md">
                          College
                        </span>
                        <span className="text-[10px] font-semibold text-text-secondary flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </span>
                      </div>
                      
                      <h4 className="font-display font-extrabold text-sm sm:text-base text-text-primary leading-tight">
                        {item.role}
                      </h4>
                      <h5 className="font-semibold text-[11px] text-text-secondary mt-0.5">
                        {item.company}
                      </h5>
                      <p className="text-text-secondary text-xs leading-relaxed mt-2 pt-2 border-t border-border-custom/50">
                        {item.desc}
                      </p>
                    </motion.div>
                  </motion.div>
                ))}
            </div>
          </div>

          {/* Column 3: Core Strengths & Domains */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="p-2.5 rounded-xl bg-accent-muted text-accent-start border border-accent-start/20">
                <Award className="w-5 h-5" />
              </span>
              <h3 className="font-display font-extrabold text-lg sm:text-xl text-text-primary tracking-tight">
                Core Strengths
              </h3>
            </div>
            
            <div className="relative border-l border-border-custom ml-3 sm:ml-4 pl-6 sm:pl-7 space-y-6">
              {/* Vertical Glowing Line */}
              <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-accent-start via-accent-end to-transparent" />
              
              {timelineData
                .filter((item) => item.type === 'strength')
                .map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 24, x: -12 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="relative text-left animate-gpu"
                  >
                    {/* Node Icon */}
                    <span className="absolute -left-[36px] sm:-left-[42px] top-1 flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-bg-secondary border-2 border-accent-start text-accent-start shadow-md shadow-accent/20 z-10">
                      <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                    
                    {/* Content Card */}
                    <motion.div
                      whileHover={{ y: -4, x: 4 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="luxury-card p-5 rounded-2xl cursor-default"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                        <span className="inline-block px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-accent-start bg-accent-muted border border-accent-start/20 rounded-md">
                          Strength
                        </span>
                        <span className="text-[10px] font-semibold text-text-secondary flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </span>
                      </div>
                      
                      <h4 className="font-display font-extrabold text-sm sm:text-base text-text-primary leading-tight">
                        {item.role}
                      </h4>
                      <h5 className="font-semibold text-[11px] text-text-secondary mt-0.5">
                        {item.company}
                      </h5>
                      <p className="text-text-secondary text-xs leading-relaxed mt-2 pt-2 border-t border-border-custom/50">
                        {item.desc}
                      </p>
                    </motion.div>
                  </motion.div>
                ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
