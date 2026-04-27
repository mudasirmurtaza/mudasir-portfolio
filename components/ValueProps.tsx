"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Target, Brain } from 'lucide-react';
import { portfolioData } from '@/lib/data';

const icons = { Code, Target, Brain };

const accentColors = [
  { bg: 'bg-amber-50', icon: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200/50', hover: 'group-hover:border-amber-300' },
  { bg: 'bg-orange-50', icon: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200/50', hover: 'group-hover:border-orange-300' },
  { bg: 'bg-stone-50', icon: 'bg-stone-100', text: 'text-stone-700', border: 'border-stone-200', hover: 'group-hover:border-stone-400' },
];

export function ValueProps() {
  return (
    <section id="systems" className="py-20 md:py-28 bg-white border-y border-stone-100">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono font-medium text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200/60 px-3 py-1.5 rounded-full">
              What I bring
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-5 mb-3">
              {portfolioData.about.title}
            </h2>
            <p className="text-stone-500 max-w-lg mx-auto">
              A unique blend of engineering depth and operational breadth.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {portfolioData.about.pillars.map((pillar, i) => {
            const Icon = icons[pillar.icon as keyof typeof icons];
            const c = accentColors[i];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className={`group relative p-7 rounded-2xl bg-white border border-stone-200 ${c.hover} transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden`}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 ${c.bg} rounded-full blur-2xl opacity-60 -translate-y-1/2 translate-x-1/2 group-hover:opacity-100 transition-opacity`} />
                <div className={`relative w-11 h-11 rounded-xl ${c.icon} flex items-center justify-center mb-5`}>
                  <Icon className={`w-5 h-5 ${c.text}`} />
                </div>
                <h3 className="text-lg font-semibold text-stone-900 mb-3 relative">{pillar.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed relative">{pillar.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
