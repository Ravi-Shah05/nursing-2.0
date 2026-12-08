'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, Bell, GraduationCap, School, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';

type Tab = 'nursing' | 'school';

const content = {
  nursing: {
    image: '/img/campus-nursing.jpeg',
    alt: 'Sunrise College of Nursing, Dahod — Admissions 2026-27',
    eyebrow: 'College of Nursing',
    intro: (
      <>
        Join Sunrise College of Nursing, Dahod for professional excellence. Seats available for{' '}
        <span className="text-medical-primary font-black">M.Sc, P.B.B.Sc, B.Sc Nursing, GNM, ANM &amp; D.M.L.T</span> programs.
      </>
    ),
    facts: [
      { label: 'Programs', value: 'UG · PG · Diplomas' },
      { label: 'Approved By', value: 'Gujarat Nursing Council' },
      { label: 'Affiliated With', value: site.recognition.university, wide: true },
    ],
    href: '/nursing',
    explore: 'View Courses',
  },
  school: {
    image: '/img/campus-school.jpeg',
    alt: 'Sunrise Public School campus, Dahod — Admissions 2026-27',
    eyebrow: 'Sunrise Public School',
    intro: (
      <>
        Admissions open for <span className="text-medical-primary font-black">Grades 1 to 12</span> in English &amp; Gujarati
        medium, with <span className="text-medical-primary font-black">Science, Commerce &amp; Arts</span> streams for Classes 11 &amp; 12.
      </>
    ),
    facts: [
      { label: 'Grades', value: '1 to 12' },
      { label: 'Medium', value: 'English & Gujarati' },
      { label: 'Collaborations', value: 'Gyan Manjari (Science) · Navkar Institute (Commerce)', wide: true },
    ],
    href: '/school',
    explore: 'Explore School',
  },
} as const;

export default function PopupBanner() {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('nursing');

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const c = content[tab];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Admissions 2026-27"
            className="relative w-full max-w-lg max-h-[92vh] bg-white rounded-3xl sm:rounded-4xl shadow-2xl flex flex-col overflow-hidden"
          >
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-9 h-9 sm:w-10 sm:h-10 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col overflow-y-auto min-h-0">
              {/* Image header */}
              <div className="relative h-40 sm:h-56 md:h-64 w-full bg-medical-primary overflow-hidden shrink-0">
                <AnimatePresence mode="wait">
                  <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                    <Image src={c.image} alt={c.alt} fill className="object-cover opacity-60" />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-linear-to-t from-medical-dark via-transparent to-transparent" />

                <div className="absolute bottom-4 sm:bottom-6 left-5 right-5 sm:left-8 sm:right-8">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-lg flex items-center justify-center text-medical-primary shadow-lg shrink-0">
                      <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <span className="text-white text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em]">Admissions Announcement</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tighter leading-tight">
                    Session 2026-27 <br /> Admissions Open!
                  </h2>
                </div>
              </div>

              <div className="p-5 sm:p-8 space-y-4 sm:space-y-5">
                {/* Institution switch */}
                <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl" role="tablist">
                  {([
                    { id: 'nursing', label: 'Nursing College', icon: GraduationCap },
                    { id: 'school', label: 'School (1-12)', icon: School },
                  ] as const).map((t) => (
                    <button
                      key={t.id}
                      role="tab"
                      aria-selected={tab === t.id}
                      onClick={() => setTab(t.id)}
                      className={`flex items-center justify-center gap-2 py-2.5 sm:py-3 rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-widest transition-all ${
                        tab === t.id ? 'bg-medical-primary text-white shadow-lg' : 'text-slate-500 hover:text-medical-primary'
                      }`}
                    >
                      <t.icon className="w-4 h-4" /> {t.label}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 sm:space-y-5"
                  >
                    <p className="text-slate-600 font-bold leading-relaxed text-sm sm:text-base">{c.intro}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {c.facts.map((f) => (
                        <div
                          key={f.label}
                          className={`bg-slate-50 p-3.5 sm:p-4 rounded-2xl border border-slate-100 ${'wide' in f && f.wide ? 'sm:col-span-2' : ''}`}
                        >
                          <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1">{f.label}</p>
                          <p className="text-sm font-black text-slate-800">{f.value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link
                        href="/contact"
                        onClick={() => setIsOpen(false)}
                        className="flex-1 bg-accent hover:bg-accent-dark text-medical-primary px-6 py-3.5 sm:py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-accent/20 flex items-center justify-center gap-2"
                      >
                        Apply Now <ChevronRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={c.href}
                        onClick={() => setIsOpen(false)}
                        className="flex-1 bg-white border-2 border-slate-100 text-slate-600 hover:border-medical-primary hover:text-medical-primary px-6 py-3.5 sm:py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center"
                      >
                        {c.explore}
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <a
                  href={site.phoneHref}
                  className="flex items-center justify-center gap-2 text-[10px] text-slate-400 hover:text-medical-primary font-bold uppercase tracking-widest pt-1 transition-colors"
                >
                  <Phone className="w-3 h-3" /> Contact Counselor: {site.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
