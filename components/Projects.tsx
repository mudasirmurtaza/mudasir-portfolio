"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/lib/data';
import { User, Activity, ExternalLink } from 'lucide-react';

const categoryColors: Record<string, string> = {
  'AI Research': 'bg-violet-50 text-violet-700 border-violet-200',
  'SaaS Product': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Community Leadership': 'bg-amber-50 text-amber-700 border-amber-200',
};

const statusStyles: Record<string, string> = {
  'Live': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Published Research': 'bg-violet-50 text-violet-700 border-violet-200',
  'Completed': 'bg-stone-100 text-stone-600 border-stone-200',
};

function getStatusStyle(status: string): string {
  for (const key of Object.keys(statusStyles)) {
    if (status.includes(key)) return statusStyles[key];
  }
  return 'bg-stone-100 text-stone-600 border-stone-200';
}

function StatusDot({ status }: { status: string }) {
  const color = status.includes('Live') ? 'bg-emerald-500' : status.includes('Published') ? 'bg-violet-500' : 'bg-stone-400';
  return (
    <span className={`inline-block w-2 h-2 rounded-full ${color} ${status.includes('Live') ? 'shadow-[0_0_6px_rgba(16,185,129,0.5)]' : ''}`} />
  );
}

export function Projects() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="projects" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-xs font-mono font-medium text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200/60 px-3 py-1.5 rounded-full">
            Portfolio
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mt-5 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-2">Systems & Projects</h2>
              <p className="text-stone-500">Technical leadership and AI engineering in action.</p>
            </div>
            <span className="text-xs font-mono text-stone-400 whitespace-nowrap">{portfolioData.projects.length} projects</span>
          </div>
        </motion.div>

        {/* Table header - desktop */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 text-[11px] font-semibold text-stone-400 uppercase tracking-wider border-b border-stone-200 mb-2">
          <div className="col-span-4">Project</div>
          <div className="col-span-2">Role</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">Impact</div>
          <div className="col-span-2">Stack</div>
        </div>

        <div className="space-y-2">
          {portfolioData.projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`group bg-white border rounded-xl overflow-hidden transition-all duration-200 shadow-sm cursor-default ${
                hovered === i ? 'border-amber-300 shadow-md shadow-amber-900/8 -translate-y-0.5' : 'border-stone-200'
              }`}
            >
              {/* Mobile layout */}
              <div className="md:hidden p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <StatusDot status={project.status} />
                      <h3 className="font-semibold text-stone-900 text-sm group-hover:text-amber-700 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-xs text-stone-500 leading-relaxed pl-4">{project.description}</p>
                  </div>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded border shrink-0 ${getStatusStyle(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 pl-4">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] font-medium bg-stone-100 text-stone-600 border border-stone-200 px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="text-xs font-mono text-stone-400 pl-4">{project.metrics}</div>
              </div>

              {/* Desktop layout */}
              <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-4 items-center">
                <div className="col-span-4">
                  <div className="flex items-center gap-2.5 mb-1">
                    <StatusDot status={project.status} />
                    <h3 className="font-semibold text-stone-900 text-sm group-hover:text-amber-700 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-xs text-stone-500 pl-4.5 line-clamp-1">{project.description}</p>
                </div>
                <div className="col-span-2">
                  <div className="flex items-center gap-1.5 text-xs text-stone-500">
                    <User className="w-3 h-3 text-stone-300" />
                    <span className="truncate">{project.role}</span>
                  </div>
                </div>
                <div className="col-span-2">
                  <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full border ${getStatusStyle(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="text-xs font-mono text-stone-600 truncate block">{project.metrics}</span>
                </div>
                <div className="col-span-2 flex flex-wrap gap-1">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] font-medium bg-stone-100 text-stone-600 border border-stone-200 px-1.5 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
