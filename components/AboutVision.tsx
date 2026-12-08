"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Target, Heart, Quote, Compass, BookOpen, HeartPulse, Microscope, Award, Scale, Users, GraduationCap } from 'lucide-react';
import Link from 'next/link';

const objectives = [
  "Prepare students to provide comprehensive nursing care using the nursing process.",
  "Develop the ability to apply scientific knowledge and clinical skills in patient care.",
  "Train students to function effectively as members of the healthcare team.",
  "Foster critical thinking, problem-solving, and decision-making abilities.",
  "Promote engagement in nursing research and evidence-based practice.",
  "Enable graduates to take up leadership and managerial roles in healthcare settings.",
  "Encourage students to participate in community health and outreach programs.",
  "Uphold ethical, legal, and professional standards in nursing practice.",
  "Prepare nurses for continuing education and advanced studies."
];

const missionPoints = [
  "Providing quality nursing education in accordance with the standards of the Indian Nursing Council and Gujarat Nursing Council.",
  "Preparing graduates to deliver holistic, evidence-based nursing care in diverse healthcare settings.",
  "Promoting research activities and critical thinking to improve nursing practice and outcomes.",
  "Developing professional competence, leadership skills, and accountability among students.",
  "Instilling ethical values, compassion, and social responsibility in the nursing profession.",
  "Encouraging participation in community health services and national health programs.",
  "Supporting lifelong learning and continuing nursing education."
];

const missionIcons = [BookOpen, HeartPulse, Microscope, Award, Scale, Users, GraduationCap];

export default function AboutVision() {
  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div aria-hidden className="absolute top-40 -left-32 w-96 h-96 rounded-full bg-medical-light/40 blur-[120px] pointer-events-none" />
      <div aria-hidden className="absolute bottom-40 -right-32 w-96 h-96 rounded-full bg-accent/20 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative">
        <div className="text-center mb-14 sm:mb-16">
          <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">What Guides Us</div>
          <h2 className="text-3xl sm:text-5xl font-black text-medical-dark tracking-tighter">Vision, Philosophy &amp; Mission</h2>
        </div>

        {/* Vision + Philosophy */}
        <div className="grid lg:grid-cols-5 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 relative overflow-hidden rounded-[2.5rem] bg-linear-to-br from-medical-primary to-medical-dark p-8 sm:p-12 text-white shadow-2xl shadow-medical-primary/20 group"
          >
            <div aria-hidden className="absolute -top-20 -right-20 w-72 h-72 rounded-full border-[40px] border-white/5 transition-transform duration-1000 group-hover:scale-110" />
            <div aria-hidden className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full border-[24px] border-accent/10" />
            <Quote aria-hidden className="absolute top-8 right-8 w-16 h-16 text-white/5" />
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-accent text-medical-primary flex items-center justify-center shadow-lg shadow-accent/20">
                  <Target className="w-7 h-7" />
                </div>
                <span className="text-accent font-black uppercase tracking-[0.25em] text-xs">Our Vision</span>
              </div>
              <p className="text-xl sm:text-2xl lg:text-[1.7rem] font-bold leading-snug tracking-tight text-white text-balance">
                To be a center of excellence in nursing education, fostering <span className="text-accent">competent, compassionate, and ethically grounded</span> nursing professionals who contribute effectively to the healthcare system and improve the quality of life of individuals, families, and communities.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 relative overflow-hidden rounded-[2.5rem] bg-accent/15 border border-accent/30 p-8 sm:p-10 flex flex-col group"
          >
            <div aria-hidden className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-accent/30 blur-2xl transition-transform duration-700 group-hover:scale-125" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-medical-primary text-accent flex items-center justify-center shadow-lg shadow-medical-primary/20">
                  <Heart className="w-7 h-7" />
                </div>
                <span className="text-medical-primary font-black uppercase tracking-[0.25em] text-xs">Our Philosophy</span>
              </div>
              <p className="text-slate-700 text-lg leading-relaxed font-medium mb-6">
                Health is a dynamic state of <strong className="text-medical-dark">physical, mental, social, and spiritual</strong> well-being.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Nursing is a noble profession and service-oriented discipline dedicated to the care of individuals, families, and communities.
              </p>
              <div className="mt-auto pt-8 flex flex-wrap gap-2">
                {['Physical', 'Mental', 'Social', 'Spiritual'].map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-full bg-white text-[10px] font-black uppercase tracking-widest text-medical-primary shadow-sm">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mission */}
        <div className="mt-6 grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2.5rem] bg-medical-light/40 border border-medical-primary/10 p-8 sm:p-10 flex flex-col lg:sticky lg:top-28 self-start"
          >
            <div className="w-14 h-14 rounded-2xl bg-medical-primary text-white flex items-center justify-center mb-8 shadow-lg shadow-medical-primary/20">
              <Compass className="w-7 h-7" />
            </div>
            <span className="text-medical-primary font-black uppercase tracking-[0.25em] text-xs mb-3">Our Mission</span>
            <h3 className="text-3xl font-black text-medical-dark tracking-tighter leading-tight mb-4">Committed aims for every student we shape</h3>
            <p className="text-slate-600 leading-relaxed mb-8">Seven commitments that drive student formation and our healthcare impact.</p>
            <div className="text-7xl font-black text-medical-primary/15 tracking-tighter leading-none mb-8">0{missionPoints.length}</div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link href="/nursing" className="text-center px-6 py-4 bg-medical-primary text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-medical-primary/20 hover:bg-medical-dark transition-colors">Explore Programs</Link>
              <Link href="/contact" className="text-center px-6 py-4 bg-white border border-slate-200 rounded-2xl text-medical-dark font-black text-xs uppercase tracking-widest hover:border-medical-primary transition-colors">Contact Admissions</Link>
            </div>
          </motion.div>

          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {missionPoints.map((point, index) => {
              const Icon = missionIcons[index % missionIcons.length];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index % 2) * 0.08 }}
                  viewport={{ once: true }}
                  className={`group relative overflow-hidden rounded-3xl bg-white border border-slate-100 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-medical-primary/10 hover:border-medical-primary/20 ${index === missionPoints.length - 1 ? 'sm:col-span-2' : ''}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-medical-light text-medical-primary flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-medical-primary group-hover:text-accent">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-accent-dark">Commitment 0{index + 1}</span>
                      <p className="mt-1 text-sm text-slate-700 leading-relaxed font-medium">{point}</p>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-500 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Objectives */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">What We Commit To</div>
            <h3 className="text-3xl md:text-4xl font-black text-medical-dark tracking-tighter">Our Objectives</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {objectives.map((obj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: (i % 3) * 0.08 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:border-medical-primary/30 transition-colors"
              >
                <span className="w-9 h-9 rounded-xl bg-medical-primary text-white flex items-center justify-center font-black text-sm shrink-0">{i + 1}</span>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">{obj}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
