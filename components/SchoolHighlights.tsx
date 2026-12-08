'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, FlaskConical, Monitor, ShieldCheck, Bus, Trophy } from 'lucide-react';
import { site } from '@/lib/site';

const institutions = [
  {
    name: 'Sunrise Public School',
    grades: 'Grades 1 to 8',
    desc: 'English & Gujarati medium primary education in a safe, student-friendly environment with smart classrooms.',
  },
  {
    name: 'New Sunrise Public School',
    grades: 'Grades 9 to 12',
    desc: 'Secondary & Higher Secondary with Science, Commerce and Arts streams and career-oriented coaching.',
  },
];

const highlights = [
  { title: 'AC Smart Classrooms', icon: Monitor },
  { title: 'Science & Computer Labs', icon: FlaskConical },
  { title: 'Library', icon: BookOpen },
  { title: 'Sports & Cultural Activities', icon: Trophy },
  { title: 'Safe Campus with CCTV', icon: ShieldCheck },
  { title: 'Transportation', icon: Bus },
];

export default function SchoolHighlights() {
  return (
    <section id="school" className="py-24 bg-slate-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className="text-medical-primary font-black uppercase tracking-[0.3em] text-[10px] mb-8 relative inline-block">
              English &amp; Gujarati Medium · Grades 1 to 12
              <div className="absolute -bottom-2 left-0 w-1/2 h-1 bg-medical-primary rounded-full" />
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter leading-none text-balance">
              Sunrise Public School
            </h2>
            <p className="text-slate-600 mb-10 text-lg leading-relaxed font-bold text-balance">
              Learning Today. Leading Tomorrow. Quality education, modern facilities and holistic development — from
              Primary to Higher Secondary, on the same Delsar, Dahod campus.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {institutions.map((s) => (
                <div key={s.name} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                  <p className="text-[10px] uppercase font-black tracking-widest text-accent-dark mb-2">{s.grades}</p>
                  <h3 className="text-lg font-black text-medical-dark tracking-tight mb-2">{s.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-bold">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/school"
                className="inline-flex items-center justify-center gap-3 bg-medical-primary text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-medical-dark transition-all shadow-xl shadow-medical-primary/20"
              >
                Explore School <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center bg-white border border-slate-200 text-medical-dark px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:border-medical-primary transition-all"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
          </motion.div>

          {/* Visual + highlights */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-6"
          >
            <div className="relative aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl">
              <Image src="/img/campus-school.jpeg" alt="Sunrise Public School campus, Dahod" fill className="object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-medical-dark/70 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2">
                {['Science', 'Commerce', 'Arts'].map((s) => (
                  <span key={s} className="px-4 py-1.5 bg-white/15 backdrop-blur-md border border-white/20 rounded-full text-[10px] uppercase tracking-widest font-black text-white">
                    {s} Stream
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {highlights.map((h) => (
                <div key={h.title} className="bg-white p-4 rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-medical-light flex items-center justify-center text-medical-primary">
                    <h.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-black text-slate-700 leading-tight">{h.title}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
