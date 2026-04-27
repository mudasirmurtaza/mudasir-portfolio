"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '@/lib/data';
import { Briefcase, GraduationCap, Users, ChevronDown, ChevronUp } from 'lucide-react';

function ExpandableCard({ exp, index }: { exp: any; index: number }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="relative"
    >
      <div className="absolute -left-[37px] top-5 w-3.5 h-3.5 rounded-full bg-white border-2 border-amber-600 shadow-sm" />
      <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:border-amber-200 transition-colors shadow-sm">
        <div className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-3 gap-3">
            <div>
              <h4 className="text-base font-semibold text-stone-900 mb-0.5">{exp.role}</h4>
              <span className="text-sm font-medium text-amber-700">{exp.company}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="text-xs font-mono text-stone-500 bg-stone-100 border border-stone-200 px-2 py-1 rounded-md">
                {exp.type}
              </span>
              <span className="text-xs font-mono text-amber-800 bg-amber-50 border border-amber-200 px-2 py-1 rounded-md">
                {exp.focus}
              </span>
              <span className="text-xs text-stone-400 font-mono">{exp.period}</span>
            </div>
          </div>

          <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-100 mb-4">
            <p className="text-xs text-amber-800 italic leading-relaxed">"{exp.keyPhrase}"</p>
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-2 overflow-hidden"
              >
                {exp.description.map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-2.5 text-stone-500 text-sm leading-relaxed">
                    <span className="mt-2 w-1 h-1 rounded-full bg-amber-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>

          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-3 flex items-center gap-1.5 text-xs text-stone-400 hover:text-amber-700 transition-colors font-medium"
          >
            {expanded ? (
              <><ChevronUp className="w-3.5 h-3.5" /> Less detail</>
            ) : (
              <><ChevronDown className="w-3.5 h-3.5" /> More detail</>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-stone-50/80">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <span className="text-xs font-mono font-medium text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200/60 px-3 py-1.5 rounded-full">
            Career journey
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-5 mb-3">Experience</h2>
          <p className="text-stone-500 max-w-lg">
            Management, instructional, and leadership roles across the tech industry.
          </p>
        </motion.div>

        <div className="space-y-16">
          {/* Management */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 bg-amber-100 rounded-xl">
                <Briefcase className="w-5 h-5 text-amber-700" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-stone-900">Management Wing</h3>
                <p className="text-xs text-stone-400 font-mono">{portfolioData.experience.management.length} roles</p>
              </div>
            </div>
            <div className="space-y-6 border-l-2 border-stone-200 ml-4 pl-8">
              {portfolioData.experience.management.map((exp, i) => (
                <ExpandableCard key={i} exp={exp} index={i} />
              ))}
            </div>
          </div>

          {/* Instructional */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 bg-orange-100 rounded-xl">
                <GraduationCap className="w-5 h-5 text-orange-700" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-stone-900">Instructional Wing</h3>
                <p className="text-xs text-stone-400 font-mono">{portfolioData.experience.instructional.length} roles</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {portfolioData.experience.instructional.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white border border-stone-200 rounded-2xl p-6 hover:border-orange-200 transition-colors shadow-sm"
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <h4 className="font-semibold text-stone-900 text-sm">{exp.role}</h4>
                    <span className="text-xs font-mono text-stone-400 shrink-0 ml-2">{exp.period}</span>
                  </div>
                  <span className="text-xs font-medium text-orange-700 mb-3 block">{exp.company}</span>
                  <p className="text-sm text-stone-500 leading-relaxed">
                    {typeof exp.description === 'string' ? exp.description : exp.description[0]}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Community */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 bg-stone-200 rounded-xl">
                <Users className="w-5 h-5 text-stone-700" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-stone-900">Community & Leadership</h3>
                <p className="text-xs text-stone-400 font-mono">{portfolioData.experience.community.length} roles</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {portfolioData.experience.community.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white border border-stone-200 rounded-2xl p-6 hover:border-stone-400 transition-colors flex flex-col shadow-sm"
                >
                  <div className="mb-3 flex-grow">
                    <h4 className="font-semibold text-stone-900 mb-0.5">{exp.company}</h4>
                    <span className="text-sm text-stone-600 font-medium block mb-2">{exp.role}</span>
                    <p className="text-sm text-stone-500 leading-relaxed">
                      {typeof exp.description === 'string' ? exp.description : exp.description[0]}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-stone-100 mt-auto gap-2">
                    <span className="text-xs font-mono text-stone-400">{exp.period}</span>
                    <span className="text-xs font-medium bg-stone-100 text-stone-600 border border-stone-200 px-2 py-1 rounded-md">
                      {exp.focus}
                    </span>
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
