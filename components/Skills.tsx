"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/lib/data';
import { CheckCircle2, Wrench, Code2, Award } from 'lucide-react';

const certLogos: Record<string, string> = {
  'Google Project Management': 'G',
  'Azure AI Fundamentals': 'Az',
  'GitHub Foundations': 'GH',
  'Salesforce AI Associate': 'SF',
};

const certColors = [
  'from-blue-100 to-blue-200 text-blue-700',
  'from-sky-100 to-sky-200 text-sky-700',
  'from-gray-100 to-gray-200 text-gray-700',
  'from-teal-100 to-teal-200 text-teal-700',
];

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-stone-50/80 border-y border-stone-100">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <span className="text-xs font-mono font-medium text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200/60 px-3 py-1.5 rounded-full">
            Technical profile
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-5 mb-3">Skills & Certifications</h2>
          <p className="text-stone-500">The tools, platforms, and credentials that power my work.</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Skills - wider column */}
          <div className="lg:col-span-3 space-y-8">
            {/* Ops */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <Wrench className="w-4 h-4 text-amber-700" />
                </div>
                <h3 className="font-semibold text-stone-900">Operations & Workflow</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {portfolioData.skills.ops.map((skill, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="px-3 py-1.5 text-sm font-medium text-stone-700 bg-stone-50 hover:bg-amber-50 hover:text-amber-800 hover:border-amber-200 rounded-lg border border-stone-200 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Tech */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Code2 className="w-4 h-4 text-orange-700" />
                </div>
                <h3 className="font-semibold text-stone-900">AI & Development</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {portfolioData.skills.tech.map((skill, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    className="px-3 py-1.5 text-sm font-medium text-stone-700 bg-stone-50 hover:bg-orange-50 hover:text-orange-800 hover:border-orange-200 rounded-lg border border-stone-200 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm h-full">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="p-2 bg-stone-100 rounded-lg">
                  <Award className="w-4 h-4 text-stone-700" />
                </div>
                <h3 className="font-semibold text-stone-900">Certifications</h3>
              </div>
              <div className="space-y-3">
                {portfolioData.skills.certs.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                    className="flex items-center gap-4 p-3.5 bg-stone-50 border border-stone-200 rounded-xl hover:border-stone-300 transition-colors group"
                  >
                    <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${certColors[i]} flex items-center justify-center text-xs font-bold shrink-0`}>
                      {certLogos[cert] || cert.substring(0, 2).toUpperCase()}
                    </div>
                    <span className="font-medium text-stone-700 text-sm">{cert}</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-auto shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
