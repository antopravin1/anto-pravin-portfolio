import React from 'react';
import { Briefcase, GraduationCap, Calendar, School } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Experience() {
  const timelineData = [
    {
      type: 'work',
      role: 'Full Stack Developer',
      company: 'Logic Technology - Tuticorin',
      date: 'Jan 2026 - Present',
      desc: 'Developing responsive web applications, designing and optimizing backend APIs, and collaborating on end-to-end full-stack features using React, database systems, and modern frameworks.',
    },
    {
      type: 'intern',
      role: 'Web Developer Intern',
      company: 'App Innovation Technologies - Coimbatore',
      date: 'Feb 2025 - July 2025',
      desc: 'Developing responsive web applications, optimizing frontend performance, and collaborating on building reusable user interface components using React and modern design frameworks.',
    },
    {
      type: 'college',
      role: 'M.Sc. in Computer Science with AI',
      company: 'Kamaraj College - Tuticorin',
      date: 'Batch 2023 - 2025',
      desc: 'Focused on advanced artificial intelligence concept integration, core software programming principles, software systems architecture, database management, and algorithmic problem solving.',
    },
    {
      type: 'college',
      role: 'B.Sc. in Information Technology',
      company: "Pope's College - Sawyerpuram",
      date: 'Batch 2020 - 2023',
      desc: 'Built foundational understanding in programming structures, information systems, database administration, software lifecycle development, and digital applications.',
    },
    {
      type: 'school',
      role: 'Higher Secondary Education (HSC)',
      company: 'Pope Memorial Higher Secondary School - Sawyerpuram',
      date: 'Batch 2018 - 2020',
      desc: 'Completed secondary education with specialization in Mathematics, Physics, Chemistry, and Computer Science.',
    },
    {
      type: 'school',
      role: 'Secondary School Education (SSLC)',
      company: "St.Mary's Boys Higher Secondary School - Thoothukudi",
      date: 'Batch 2018',
      desc: 'Completed secondary education with focused development in analytics, mathematics, general science, and computer basics.',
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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight"
          >
            My Journey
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
            A symmetric parallel view of my professional industry experience, college degrees, and schooling history.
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
            
            <div className="relative border-l border-border-custom pl-5 sm:pl-6 space-y-6">
              {/* Vertical Glowing Line */}
              <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-accent-start via-accent-end to-transparent" />
              
              {timelineData
                .filter((item) => item.type === 'work' || item.type === 'intern')
                .map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="relative text-left animate-gpu"
                  >
                    {/* Node Icon */}
                    <span className="absolute -left-[35px] sm:-left-[39px] top-1 flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-bg-secondary border-2 border-accent-start text-accent-start shadow-md shadow-accent/20 z-10">
                      <Briefcase className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                    
                    {/* Content Card */}
                    <div className="bg-bg-tertiary border border-border-custom/80 p-4.5 rounded-xl shadow-md hover:border-accent/40 hover:shadow-accent/5 transition-all duration-300">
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
                    </div>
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
            
            <div className="relative border-l border-border-custom pl-5 sm:pl-6 space-y-6">
              {/* Vertical Glowing Line */}
              <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-accent-start via-accent-end to-transparent" />
              
              {timelineData
                .filter((item) => item.type === 'college')
                .map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="relative text-left animate-gpu"
                  >
                    {/* Node Icon */}
                    <span className="absolute -left-[35px] sm:-left-[39px] top-1 flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-bg-secondary border-2 border-accent-start text-accent-start shadow-md shadow-accent/20 z-10">
                      <GraduationCap className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                    
                    {/* Content Card */}
                    <div className="bg-bg-tertiary border border-border-custom/80 p-4.5 rounded-xl shadow-md hover:border-accent/40 hover:shadow-accent/5 transition-all duration-300">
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
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>

          {/* Column 3: School Education */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="p-2.5 rounded-xl bg-accent-muted text-accent-start border border-accent-start/20">
                <School className="w-5 h-5" />
              </span>
              <h3 className="font-display font-extrabold text-lg sm:text-xl text-text-primary tracking-tight">
                School Education
              </h3>
            </div>
            
            <div className="relative border-l border-border-custom pl-5 sm:pl-6 space-y-6">
              {/* Vertical Glowing Line */}
              <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-accent-start via-accent-end to-transparent" />
              
              {timelineData
                .filter((item) => item.type === 'school')
                .map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="relative text-left animate-gpu"
                  >
                    {/* Node Icon */}
                    <span className="absolute -left-[35px] sm:-left-[39px] top-1 flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-bg-secondary border-2 border-accent-start text-accent-start shadow-md shadow-accent/20 z-10">
                      <School className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                    
                    {/* Content Card */}
                    <div className="bg-bg-tertiary border border-border-custom/80 p-4.5 rounded-xl shadow-md hover:border-accent/40 hover:shadow-accent/5 transition-all duration-300">
                      <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                        <span className="inline-block px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-accent-start bg-accent-muted border border-accent-start/20 rounded-md">
                          School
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
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
