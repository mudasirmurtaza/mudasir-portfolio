"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Calendar, Linkedin, Github, Send, CheckCircle2, ArrowRight } from 'lucide-react';
import { portfolioData } from '@/lib/data';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('mudasirmurtaza20@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-stone-50/80">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <span className="text-xs font-mono font-medium text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200/60 px-3 py-1.5 rounded-full">
            Let's connect
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-5 mb-3">
            Ready to scale your AI operations?
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto">
            Whether you need a technical project manager, an AI operations specialist, or a strategic partner — I'm ready to help build something exceptional.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Primary CTA */}
          <motion.a
            href={portfolioData.socials.email}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="group flex flex-col items-center justify-center gap-3 p-8 bg-stone-900 text-white rounded-2xl hover:bg-stone-800 transition-all shadow-lg shadow-stone-900/20 hover:shadow-xl hover:shadow-stone-900/25 hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Send className="w-5 h-5" />
            </div>
            <div className="text-center">
              <div className="font-semibold mb-1">Send an Email</div>
              <div className="text-sm text-stone-400">mudasirmurtaza20@gmail.com</div>
            </div>
            <ArrowRight className="w-4 h-4 mt-1 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          {/* Calendly */}
          <motion.a
            href={portfolioData.socials.calendly}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group flex flex-col items-center justify-center gap-3 p-8 bg-white border border-stone-200 rounded-2xl hover:border-amber-300 transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Calendar className="w-5 h-5 text-amber-700" />
            </div>
            <div className="text-center">
              <div className="font-semibold text-stone-900 mb-1">Book a Call</div>
              <div className="text-sm text-stone-400">Free 20-min consultation</div>
            </div>
            <ArrowRight className="w-4 h-4 mt-1 text-stone-400 group-hover:text-amber-700 group-hover:translate-x-1 transition-all" />
          </motion.a>
        </div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-4 mt-8"
        >
          <a
            href={portfolioData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-stone-200 text-stone-500 hover:text-amber-700 hover:border-amber-200 hover:bg-amber-50 transition-all text-sm font-medium"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </a>
          <a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-stone-200 text-stone-500 hover:text-stone-900 hover:border-stone-400 hover:bg-stone-100 transition-all text-sm font-medium"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
