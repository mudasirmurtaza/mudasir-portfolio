"use client";

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { motion } from 'framer-motion';
import { portfolioData } from '@/lib/data';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start', skipSnaps: false },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', () => setSelectedIndex(emblaApi.selectedScrollSnap()));
  }, [emblaApi]);

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <span className="text-xs font-mono font-medium text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200/60 px-3 py-1.5 rounded-full">
            Social proof
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-5 mb-3">Recommendations</h2>
          <p className="text-stone-500 max-w-md mx-auto">
            What colleagues and leaders say about working with me.
          </p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4 touch-pan-y">
              {portfolioData.testimonials.map((t, i) => (
                <div
                  key={i}
                  className="min-w-0 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4"
                >
                  <div className="h-full bg-stone-50 border border-stone-200 rounded-2xl p-6 flex flex-col hover:border-amber-200 transition-colors group shadow-sm">
                    <Quote className="w-6 h-6 text-amber-200 group-hover:text-amber-300 transition-colors mb-4 shrink-0" />
                    <p className="text-stone-600 text-sm leading-relaxed flex-grow mb-6">
                      "{t.text}"
                    </p>
                    <div className="flex items-center gap-3 pt-5 border-t border-stone-200 mt-auto">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-sm shadow-sm shrink-0">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-stone-900 font-semibold text-sm">{t.name}</div>
                        <div className="text-amber-700 text-xs">{t.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={scrollPrev}
              className="w-9 h-9 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-1.5">
              {portfolioData.testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === selectedIndex ? 'w-6 bg-amber-600' : 'w-1.5 bg-stone-200 hover:bg-stone-300'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={scrollNext}
              className="w-9 h-9 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
