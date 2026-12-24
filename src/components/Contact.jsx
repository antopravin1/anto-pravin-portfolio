import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Globe, Send, CheckCircle2, AlertCircle, Phone } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const successTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (successTimerRef.current) clearTimeout(successTimerRef.current);
    };
  }, []);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = 'Please enter your name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Please enter your email.';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) {
      tempErrors.subject = 'Please enter a subject.';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Please enter a message.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrors({});
    if (successTimerRef.current) clearTimeout(successTimerRef.current);

    try {
      const payload = new FormData();
      payload.append('access_key', (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim());
      // payload.append('from_name', formData.name.trim()); // <-- intha oru line add pannunga
      // payload.append('name', formData.name.trim());
      // payload.append('email', formData.email.trim());
      // payload.append('subject', `Portfolio Inquiry: ${formData.subject.trim()}`);
      // payload.append('message', formData.message.trim());
      payload.append('from_name', formData.name.trim());
      payload.append('name', formData.name.trim());
      payload.append('email', formData.email.trim());
      payload.append('subject', `Portfolio Inquiry: ${formData.subject.trim()}`);
      payload.append('Topic', formData.subject.trim()); // mail body-la subject-um kaatta
      payload.append('message', formData.message.trim());

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        successTimerRef.current = setTimeout(() => setSubmitSuccess(false), 6000);
      } else {
        setErrors({ submit: data.message || 'Something went wrong. Please try again.' });
      }
    } catch (error) {
      setErrors({
        submit: 'Could not reach the mail server. Please check your connection or email antopravin1@gmail.com directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-bg-secondary relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-10 -translate-y-1/2" />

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
            Get In Touch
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
            Have a project in mind, a question to ask, or simply want to say hello? Drop a line below.
          </motion.p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          {/* Info Details Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-8 text-left"
          >
            <div>
              <h3 className="font-display font-bold text-2xl text-text-primary">
                Let's discuss details
              </h3>
              <p className="text-text-secondary text-sm sm:text-base mt-2 leading-relaxed">
                I am responsive to emails and usually reply within 24 business hours. If you are starting a new project, please detail the primary scope or stack requirements.
              </p>
            </div>

            {/* Quick Contacts */}
            <div className="space-y-3.5">
              {[
                { icon: Mail, title: 'Email', detail: 'antopravin1@gmail.com', href: 'mailto:antopravin1@gmail.com', external: false },
                { icon: Phone, title: 'Phone', detail: '+91-867-500-9009', href: 'tel:+918675009009', external: false },
                { icon: Linkedin, title: 'LinkedIn', detail: 'linkedin.com/in/antony-pravin', href: 'https://www.linkedin.com/in/antony-pravin/', external: true },
                { icon: Github, title: 'GitHub', detail: 'github.com/antopravin1', href: 'https://github.com/antopravin1', external: true },
                { icon: Globe, title: 'Location', detail: 'Tuticorin, Tamil Nadu, India', href: null, external: false },
              ].map((item, idx) => {
                const Icon = item.icon;
                const CardTag = item.href ? motion.a : motion.div;
                const linkProps = item.href
                  ? {
                    href: item.href,
                    ...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
                  }
                  : {};

                return (
                  <CardTag
                    key={item.title}
                    {...linkProps}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -3, x: 4 }}
                    className={`group flex gap-4 p-4 sm:p-4.5 luxury-card rounded-2xl items-center ${item.href ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-accent-muted/70 text-accent-start border border-accent-start/10 shadow-xs flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:bg-accent-start group-hover:text-white group-hover:shadow-md group-hover:shadow-accent/20">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-[11px] font-bold uppercase tracking-widest text-text-secondary/75">
                        {item.title}
                      </h4>
                      <p
                        className={`text-sm sm:text-base font-bold truncate transition-colors duration-250 mt-0.5 ${item.accentText
                          ? 'text-accent-start'
                          : 'text-text-primary group-hover:text-accent-start'
                          }`}
                      >
                        {item.detail}
                      </p>
                    </div>
                  </CardTag>
                );
              })}
            </div>

            {/* Subtle Quote */}
            <div className="pt-2">
              <p className="text-sm italic text-text-secondary/80">
                "Building the future of the web, one component at a time."
              </p>
              <div className="w-12 h-0.5 bg-border-custom rounded-full mt-3" />
            </div>
          </motion.div>

          {/* Form Fields Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 luxury-card rounded-3xl p-6 sm:p-8 lg:p-10 relative"
          >
            <h3 className="font-display font-bold text-xl sm:text-2xl text-text-primary mb-6 text-left">
              Message Me
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="text-left">
                  <label htmlFor="name" className="block text-[11px] font-bold uppercase tracking-wider text-text-secondary/80 mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full bg-bg-tertiary/80 border rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent-start/60 focus:bg-bg-secondary transition-all duration-250 ${errors.name ? 'border-red-500' : 'border-transparent'
                      }`}
                    placeholder="Full Name"
                    disabled={isSubmitting || submitSuccess}
                  />
                  {errors.name && (
                    <span className="flex items-center gap-1 text-[11px] text-red-500 font-semibold mt-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="text-left">
                  <label htmlFor="email" className="block text-[11px] font-bold uppercase tracking-wider text-text-secondary/80 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full bg-bg-tertiary/80 border rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent-start/60 focus:bg-bg-secondary transition-all duration-250 ${errors.email ? 'border-red-500' : 'border-transparent'
                      }`}
                    placeholder="email@example.com"
                    disabled={isSubmitting || submitSuccess}
                  />
                  {errors.email && (
                    <span className="flex items-center gap-1 text-[11px] text-red-500 font-semibold mt-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="text-left">
                <label htmlFor="subject" className="block text-[11px] font-bold uppercase tracking-wider text-text-secondary/80 mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`w-full bg-bg-tertiary/80 border rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent-start/60 focus:bg-bg-secondary transition-all duration-250 ${errors.subject ? 'border-red-500' : 'border-transparent'
                    }`}
                  placeholder="Project inquiry / Collaboration"
                  disabled={isSubmitting || submitSuccess}
                />
                {errors.subject && (
                  <span className="flex items-center gap-1 text-[11px] text-red-500 font-semibold mt-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="text-left">
                <label htmlFor="message" className="block text-[11px] font-bold uppercase tracking-wider text-text-secondary/80 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  className={`w-full bg-bg-tertiary/80 border rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent-start/60 focus:bg-bg-secondary transition-all duration-250 resize-none ${errors.message ? 'border-red-500' : 'border-transparent'
                    }`}
                  placeholder="Tell me about your project..."
                  disabled={isSubmitting || submitSuccess}
                />
                {errors.message && (
                  <span className="flex items-center gap-1 text-[11px] text-red-500 font-semibold mt-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.message}
                  </span>
                )}
              </div>

              {errors.submit && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-xs font-semibold flex items-center gap-2 text-left">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errors.submit}</span>
                </div>
              )}

              {/* Submit trigger button */}
              <button
                type="submit"
                disabled={isSubmitting || submitSuccess}
                className="w-full py-3.5 bg-gradient-accent hover:brightness-110 text-white text-sm font-semibold rounded-xl shadow-md shadow-accent/20 hover:shadow-accent/30 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Inquiry</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Success Overlay Banner */}
            <AnimatePresence>
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute inset-0 bg-bg-tertiary rounded-2xl p-8 flex flex-col items-center justify-center text-center z-20 border border-accent/20"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  >
                    <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4 drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]" />
                  </motion.div>
                  <h3 className="font-display font-extrabold text-2xl text-text-primary mb-2">Message Sent!</h3>
                  <p className="text-text-secondary text-sm max-w-sm">
                    Thank you for reaching out. Your message has been successfully transmitted. I'll get back to you shortly!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
