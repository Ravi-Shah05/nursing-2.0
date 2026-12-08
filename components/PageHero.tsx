'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

type Stat = { value: string; label: string };

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Buttons / links shown under the description. */
  actions?: ReactNode;
  /** Right-hand visual (e.g. <PhotoCollage/>). Hidden below lg so mobile stays focused. */
  visual?: ReactNode;
  /** Glassy stat chips shown under the copy. */
  stats?: Stat[];
  /** Extra content under the copy (e.g. a search box). */
  children?: ReactNode;
  align?: 'left' | 'center';
  /** Background colour of the section that follows — the curved bottom edge blends into it. */
  nextBg?: 'white' | 'slate';
};

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

/** Shared, theme-consistent sub-page hero: navy gradient, grid texture, glow orbs, curved bottom edge. */
export default function PageHero({
  eyebrow,
  title,
  description,
  actions,
  visual,
  stats,
  children,
  align = 'left',
  nextBg = 'white',
}: PageHeroProps) {
  const centered = align === 'center' && !visual;

  return (
    <section className="relative overflow-hidden bg-linear-to-br from-medical-primary via-medical-primary to-medical-dark pt-32 sm:pt-36 lg:pt-40 pb-28 sm:pb-32 text-white">
      {/* grid texture */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />
      {/* glow orbs */}
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-medical-light/20 blur-[120px] pointer-events-none"
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-40 -left-24 w-[26rem] h-[26rem] rounded-full bg-accent/30 blur-[140px] pointer-events-none"
      />
      <div aria-hidden className="absolute top-0 right-0 w-1/3 h-full bg-accent opacity-[0.04] -skew-x-12 translate-x-1/2 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className={visual ? 'grid lg:grid-cols-2 gap-12 lg:gap-16 items-center' : ''}>
          <div className={centered ? 'max-w-3xl mx-auto text-center' : 'max-w-2xl'}>
            <motion.span
              {...fade(0)}
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-accent font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              {eyebrow}
            </motion.span>

            <motion.h1
              {...fade(0.1)}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tighter leading-[1.05] text-white mb-6 text-balance"
            >
              {title}
            </motion.h1>

            {description && (
              <motion.p {...fade(0.2)} className={`text-base sm:text-lg text-white/70 leading-relaxed ${centered ? 'mx-auto' : ''} max-w-2xl`}>
                {description}
              </motion.p>
            )}

            {actions && (
              <motion.div {...fade(0.3)} className={`flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 ${centered ? 'justify-center' : ''}`}>
                {actions}
              </motion.div>
            )}

            {children && <motion.div {...fade(0.3)} className="mt-8">{children}</motion.div>}

            {stats && stats.length > 0 && (
              <motion.div
                {...fade(0.4)}
                className={`grid grid-cols-3 gap-3 sm:gap-4 mt-10 max-w-lg ${centered ? 'mx-auto' : ''}`}
              >
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-white/[0.07] border border-white/10 backdrop-blur-md px-3 py-4 text-center">
                    <div className="text-xl sm:text-2xl font-black text-accent tracking-tight leading-none">{s.value}</div>
                    <div className="mt-1.5 text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-white/60 leading-tight">{s.label}</div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {visual && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              {visual}
            </motion.div>
          )}
        </div>
      </div>

      {/* curved bottom edge */}
      <svg
        aria-hidden
        className={`absolute bottom-0 left-0 w-full h-12 sm:h-16 lg:h-20 ${nextBg === 'slate' ? 'text-slate-50' : 'text-white'}`}
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path fill="currentColor" d="M0,80 C360,10 1080,10 1440,80 L1440,80 L0,80 Z" />
      </svg>
    </section>
  );
}

type Badge = { icon: ReactNode; title: string; subtitle: string };

/** Three overlapping photos with two floating info badges — the hero's graphic. */
export function PhotoCollage({
  images,
  badges = [],
}: {
  images: [{ src: string; alt: string }, { src: string; alt: string }, { src: string; alt: string }];
  badges?: Badge[];
}) {
  const [main, second, third] = images;
  return (
    <div className="relative h-[30rem] xl:h-[32rem]">
      <div className="absolute top-0 right-0 w-[78%] h-[72%] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10 rotate-2">
        <Image src={main.src} alt={main.alt} fill sizes="40vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-medical-dark/40 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 w-[52%] h-[48%] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white -rotate-3">
        <Image src={second.src} alt={second.alt} fill sizes="25vw" className="object-cover" />
      </div>
      <div className="absolute bottom-6 right-4 w-[38%] h-[34%] rounded-[1.75rem] overflow-hidden shadow-2xl border-4 border-white rotate-3">
        <Image src={third.src} alt={third.alt} fill sizes="18vw" className="object-cover" />
      </div>

      {badges[0] && (
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-10 left-0 flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-2xl"
        >
          <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-medical-primary">
            {badges[0].icon}
          </div>
          <div className="leading-tight">
            <p className="text-sm font-black text-medical-dark">{badges[0].title}</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{badges[0].subtitle}</p>
          </div>
        </motion.div>
      )}
      {badges[1] && (
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-[52%] -right-4 flex items-center gap-3 bg-medical-dark/90 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 shadow-2xl"
        >
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-accent">
            {badges[1].icon}
          </div>
          <div className="leading-tight">
            <p className="text-sm font-black text-white">{badges[1].title}</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">{badges[1].subtitle}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
