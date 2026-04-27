"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, MapPin, Zap } from 'lucide-react';
import { portfolioData } from '@/lib/data';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-stone-50">
      {/* Layered background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[55%] h-[55%] bg-amber-500/8 rounded-full blur-[140px]" />
        <div className="absolute top-[30%] -right-[15%] w-[45%] h-[45%] bg-orange-400/6 rounded-full blur-[120px]" />
        <div className="absolute bottom-[5%] left-[25%] w-[30%] h-[30%] bg-stone-400/8 rounded-full blur-[100px]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(to right, #78716c 1px, transparent 1px),
              linear-gradient(to bottom, #78716c 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Main content */}
      <div className="flex-grow flex items-center justify-center px-6 md:px-8 pt-24 pb-16 relative z-10">
        <div className="max-w-4xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-stone-200 shadow-sm text-sm font-medium text-stone-700 mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for new opportunities
              <span className="hidden sm:flex items-center gap-1 text-stone-400 text-xs border-l border-stone-200 pl-2.5">
                <MapPin className="w-3 h-3" /> Karachi, PK
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.05]"
            >
              <span className="text-stone-900">Technical Operations</span>
              <br />
              <span className="relative">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700">
                  & ITPM
                </span>
                <span className="text-stone-700"> for the AI Era.</span>
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-lg md:text-xl text-stone-500 max-w-2xl mx-auto mb-8 leading-relaxed"
            >
              {portfolioData.hero.subHeadline}
            </motion.p>

            {/* Skill tags */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap justify-center gap-2 mb-10"
            >
              {portfolioData.hero.ticker.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 text-xs font-mono font-medium text-amber-800 bg-amber-50 border border-amber-200/70 rounded-md hover:bg-amber-100 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <a
                href="#systems"
                className="group w-full sm:w-auto px-7 py-3.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-md shadow-stone-900/15 hover:shadow-lg hover:shadow-stone-900/20"
              >
                {portfolioData.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/resume.pdf"
                download
                className="group w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-stone-50 border border-stone-200 text-stone-800 rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                {portfolioData.hero.ctaSecondary}
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-16 pt-10 border-t border-stone-200/60 grid grid-cols-3 gap-6 max-w-lg mx-auto"
            >
              {[
                { label: 'Active Projects', value: portfolioData.projectLoad.currentLoad },
                { label: 'On-Time Delivery', value: portfolioData.projectLoad.averageDelivery },
                { label: 'Roles Covered', value: portfolioData.projectLoad.roles.split(', ').length + '+' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-bold text-stone-900">{stat.value}</div>
                  <div className="text-xs text-stone-400 mt-1 font-medium">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="relative z-10 pb-8 hidden md:flex flex-col items-center gap-2 shrink-0"
      >
        <div className="w-[1px] h-10 bg-gradient-to-b from-stone-300 to-transparent" />
        <span className="text-xs text-stone-400 tracking-widest uppercase font-medium">Scroll</span>
      </motion.div>
    </section>
  );
}
