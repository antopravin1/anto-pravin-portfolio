import React from 'react';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Experience() {
  const timelineData = [
    {
      type: 'work',
      role: 'Senior Full-Stack Developer',
      company: 'Freelance & Consultant',
      date: '2024 - Present',
      desc: 'Architecting custom web applications, high-performance dashboards, and e-commerce layers. Integrating real-time state listeners and socket channels, mentoring startups on frontend stacks.',
    },
    {
      type: 'work',
      role: 'Full-Stack Developer',
      company: 'InnovateTech Solutions',
      date: '2022 - 2024',
      desc: 'Maintained and deployed high-traffic REST APIs. Re-factored legacy application structures into modern React environments, reducing load overheads. Structured clean database indexes.',
    },
    {
      type: 'work',
      role: 'Frontend Developer Intern',
      company: 'WebLabs Agency',
      date: '2021 - 2022',
      desc: 'Converted high-fidelity Figma specifications into clean, semantic React code. Developed utility libraries and styled reusable components, gaining expertise in responsive CSS paradigms.',
    },
    {
      type: 'education',
      role: 'B.S. in Computer Science',
      company: 'State University of Engineering',
      date: '2018 - 2022',
      desc: 'Graduated with honors. Developed core foundations in data algorithms, relational database administration, web programming systems, and software engineering methodologies.',
    },
  ];

  return (
    <section id="experience" className="py-20 bg-bg-secondary relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
            A timeline of my professional work experience and academic milestone achievements.
          </motion.p>
        </div>

        {/* Timeline Grid Container */}
        <div className="relative border-l border-border-custom max-w-3xl mx-auto pl-6 sm:pl-8 space-y-12">
          {/* Vertical Glowing Line Cover (Glow accent overlay) */}
          <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-accent-start via-accent-end to-transparent" />

          {timelineData.map((item, index) => {
            const Icon = item.type === 'work' ? Briefcase : GraduationCap;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative text-left"
              >
                {/* Timeline Node Icon */}
                <span className="absolute -left-[39px] sm:-left-[47px] top-1.5 flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-bg-secondary border-2 border-accent-start text-accent-start shadow-md shadow-accent/20 z-10">
                  <Icon className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
                </span>

                {/* Timeline Card Content */}
                <div className="bg-bg-tertiary border border-border-custom/80 p-6 rounded-xl shadow-md hover:border-accent/40 hover:shadow-accent/5 transition-all duration-300">
                  {/* Card Meta details */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-block px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-accent-start bg-accent-muted border border-accent-start/20 rounded-md">
                      {item.type === 'work' ? 'Work' : 'Education'}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-text-secondary">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.date}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-text-primary">
                    {item.role}
                  </h3>
                  <h4 className="font-semibold text-sm text-text-secondary mt-0.5">
                    {item.company}
                  </h4>
                  <p className="text-text-secondary text-sm leading-relaxed mt-3 pt-3 border-t border-border-custom/50">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
