"use client";

import React from 'react';
import { Linkedin, Github, Mail, ArrowUp } from 'lucide-react';
import { portfolioData } from '@/lib/data';

export function Footer() {
  return (
    <footer className="py-10 border-t border-stone-200 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="text-sm font-bold text-stone-900 mb-1">
            Mudasir<span className="text-amber-600">.</span>
          </div>
          <p className="text-xs text-stone-400">
            © {new Date().getFullYear()} Mudasir Murtaza. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a href={portfolioData.socials.linkedin} target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-lg text-stone-400 hover:text-amber-700 hover:bg-amber-50 transition-colors">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href={portfolioData.socials.github} target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-lg text-stone-400 hover:text-stone-900 hover:bg-stone-100 transition-colors">
            <Github className="w-4 h-4" />
          </a>
          <a href={portfolioData.socials.email}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors">
            <Mail className="w-4 h-4" />
          </a>
          <div className="w-px h-5 bg-stone-200 mx-1" />
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 text-xs text-stone-400 hover:text-stone-700 transition-colors font-medium"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
