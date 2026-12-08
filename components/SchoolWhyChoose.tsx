'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Snowflake, Projector, FlaskConical, Laptop, BookOpen, Trophy, Compass, Cctv, BusFront } from 'lucide-react';

/*
 * "Why Choose Sunrise?" — each card's icon animates to match its words:
 * snow drifts in the AC classroom, a projector beam glows, lab bubbles rise,
 * a cursor types, book pages flip, the trophy bounces, the compass seeks
 * direction, the CCTV camera pans with a radar ping, and the bus drives on.
 */

const loop = { repeat: Infinity, ease: 'easeInOut' as const };

function IconStage({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-16 h-16 shrink-0 rounded-2xl bg-medical-light text-medical-primary flex items-center justify-center overflow-hidden transition-colors duration-500 group-hover:bg-accent">
      {children}
    </div>
  );
}

const features: { title: string; desc: string; art: (still: boolean) => ReactNode }[] = [
  {
    title: 'AC Smart Classrooms',
    desc: 'Cool, comfortable rooms for focused learning.',
    art: (still) => (
      <IconStage>
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute top-0 w-1 h-1 rounded-full bg-medical-primary/50"
            style={{ left: `${22 + i * 26}%` }}
            animate={still ? undefined : { y: [-4, 64], opacity: [0, 1, 0] }}
            transition={{ duration: 2.4, delay: i * 0.7, ...loop, ease: 'linear' }}
          />
        ))}
        <motion.div animate={still ? undefined : { rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}>
          <Snowflake className="w-8 h-8" />
        </motion.div>
      </IconStage>
    ),
  },
  {
    title: 'Digital Learning & Projectors',
    desc: 'Lessons brought to life on the big screen.',
    art: (still) => (
      <IconStage>
        <motion.span
          className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-10 bg-linear-to-r from-accent/80 to-transparent"
          style={{ clipPath: 'polygon(0 40%, 100% 0, 100% 100%, 0 60%)' }}
          animate={still ? undefined : { opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: 2, ...loop }}
        />
        <Projector className="w-8 h-8 relative -translate-x-1" />
      </IconStage>
    ),
  },
  {
    title: 'Science Laboratories',
    desc: 'Hands-on practicals that spark curiosity.',
    art: (still) => (
      <IconStage>
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border-2 border-medical-primary/60"
            style={{ width: 6 - i, height: 6 - i, left: `${42 + (i - 1) * 9}%`, top: '38%' }}
            animate={still ? undefined : { y: [0, -22], opacity: [0, 1, 0], scale: [0.6, 1.2] }}
            transition={{ duration: 1.8, delay: i * 0.5, ...loop, ease: 'easeOut' }}
          />
        ))}
        <motion.div animate={still ? undefined : { rotate: [0, -6, 6, 0] }} transition={{ duration: 3, ...loop }}>
          <FlaskConical className="w-8 h-8" />
        </motion.div>
      </IconStage>
    ),
  },
  {
    title: 'Computer Lab',
    desc: 'Digital skills for every student.',
    art: (still) => (
      <IconStage>
        <Laptop className="w-9 h-9" />
        <div className="absolute top-[34%] left-1/2 -translate-x-1/2 flex items-center gap-0.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-1 h-1 rounded-full bg-medical-primary"
              animate={still ? undefined : { opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2, delay: i * 0.25, ...loop }}
            />
          ))}
          <motion.span
            className="w-0.5 h-2.5 bg-medical-primary"
            animate={still ? undefined : { opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </IconStage>
    ),
  },
  {
    title: 'Library',
    desc: 'A quiet space to read, explore and grow.',
    art: (still) => (
      <IconStage>
        <BookOpen className="w-8 h-8" />
        <motion.span
          className="absolute top-[32%] left-1/2 w-3 h-4 bg-medical-primary/25 rounded-r-sm origin-left"
          animate={still ? undefined : { rotateY: [0, 180, 180, 0], opacity: [0.9, 0.9, 0, 0] }}
          transition={{ duration: 2.6, ...loop, times: [0, 0.45, 0.55, 1] }}
          style={{ transformPerspective: 200 }}
        />
      </IconStage>
    ),
  },
  {
    title: 'Sports & Cultural Activities',
    desc: 'Games, music and events that build confidence.',
    art: (still) => (
      <IconStage>
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute text-[10px] leading-none text-accent-dark group-hover:text-medical-primary"
            style={{ top: '18%', left: i ? '72%' : '18%' }}
            animate={still ? undefined : { scale: [0, 1.2, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, delay: 0.5 + i * 0.4, ...loop }}
          >
            ✦
          </motion.span>
        ))}
        <motion.div animate={still ? undefined : { y: [0, -6, 0], rotate: [0, -4, 4, 0] }} transition={{ duration: 1.6, ...loop }}>
          <Trophy className="w-8 h-8" />
        </motion.div>
      </IconStage>
    ),
  },
  {
    title: 'Career Guidance',
    desc: 'Counselling that points every student forward.',
    art: (still) => (
      <IconStage>
        <motion.div
          animate={still ? undefined : { rotate: [0, 50, -35, 20, -8, 0] }}
          transition={{ duration: 3.2, ...loop, repeatDelay: 0.6 }}
        >
          <Compass className="w-8 h-8" />
        </motion.div>
      </IconStage>
    ),
  },
  {
    title: 'Safe Campus with CCTV',
    desc: 'Monitored, secure and student-friendly.',
    art: (still) => (
      <IconStage>
        <motion.span
          className="absolute inset-3 rounded-full border-2 border-medical-primary/40"
          animate={still ? undefined : { scale: [0.6, 1.6], opacity: [0.8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
        />
        <motion.div animate={still ? undefined : { rotate: [-14, 14, -14] }} transition={{ duration: 4, ...loop }} className="origin-[70%_30%]">
          <Cctv className="w-8 h-8" />
        </motion.div>
      </IconStage>
    ),
  },
  {
    title: 'Transportation',
    desc: 'Convenient travel to and from campus.',
    art: (still) => (
      <IconStage>
        <motion.div
          className="absolute bottom-2.5 left-0 flex gap-1.5"
          animate={still ? undefined : { x: [0, -14] }}
          transition={{ duration: 0.6, repeat: Infinity, ease: 'linear' }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="w-2 h-0.5 rounded-full bg-medical-primary/40" />
          ))}
        </motion.div>
        <motion.div
          animate={still ? undefined : { x: [-3, 3, -3], y: [0, -1, 0] }}
          transition={{ duration: 1.2, ...loop }}
          className="-translate-y-1"
        >
          <BusFront className="w-8 h-8" />
        </motion.div>
      </IconStage>
    ),
  },
];

export default function SchoolWhyChoose() {
  const still = useReducedMotion() ?? false;

  return (
    <section className="py-20 sm:py-24 bg-slate-50 relative overflow-hidden">
      <div aria-hidden className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-medical-light/40 blur-[120px] pointer-events-none" />
      <div aria-hidden className="absolute -bottom-24 left-0 w-96 h-96 rounded-full bg-accent/15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative">
        <div className="text-center mb-14 sm:mb-16">
          <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">Education that inspires, environment that nurtures</div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tighter">
            Why Choose <span className="relative inline-block text-medical-primary">
              Sunrise?
              <motion.span
                aria-hidden
                className="absolute left-0 -bottom-1 h-1.5 w-full rounded-full bg-accent origin-left"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              />
            </span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative overflow-hidden rounded-[2rem] bg-white border border-slate-100 p-6 sm:p-8 flex sm:flex-col items-center sm:text-center gap-5 sm:gap-0 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-medical-primary/20"
            >
              <div className="absolute inset-0 bg-linear-to-br from-medical-primary to-medical-dark opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span aria-hidden className="hidden sm:block absolute top-5 right-6 text-4xl font-black tracking-tighter text-medical-primary/5 group-hover:text-white/10 transition-colors select-none">
                0{i + 1}
              </span>
              <div className="relative z-10 sm:mb-6">{f.art(still)}</div>
              <div className="relative z-10">
                <h4 className="text-base font-black text-medical-dark tracking-tight transition-colors group-hover:text-white">{f.title}</h4>
                <p className="mt-1.5 text-sm text-slate-500 leading-relaxed transition-colors group-hover:text-white/70">{f.desc}</p>
              </div>
              <div aria-hidden className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
