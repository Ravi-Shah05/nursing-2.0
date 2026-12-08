import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingCTAs from '@/components/FloatingCTAs';
import PageHero, { PhotoCollage } from '@/components/PageHero';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Trophy, Music, FlaskConical, Monitor, Users, HeartPulse, Sparkles, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Student Life & Activities | Sunrise Group of Education, Dahod',
  description: 'Sports, science fairs, music & arts, smart classes and cultural programs at Sunrise Public School — plus community health outreach at Sunrise College of Nursing.',
};

const activityPhotos = [
  { src: '/img/activities/activity-sports.jpg', label: 'Football on the School Ground', tall: true },
  { src: '/img/activities/activity-science.jpg', label: 'Science Fair — Volcano Project' },
  { src: '/img/activities/activity-smartclass.jpg', label: 'Smart Classroom Session' },
  { src: '/img/activities/activity-chemistry.jpg', label: 'Chemistry Practicals', tall: true },
  { src: '/img/activities/activity-music.jpg', label: 'Music & Arts on the Lawn', tall: true },
  { src: '/img/activities/activity-computer.jpg', label: 'Digital Learning in Action' },
  { src: '/img/activities/activity-mentoring.jpg', label: 'Teacher-Student Mentoring' },
  { src: '/img/activities/activity-community.jpg', label: 'Proud Sunrisers' },
  { src: '/img/activities/activity-evening.jpg', label: 'Study Circle at Dusk' },
];

const programs = [
  { icon: Trophy, title: 'Sports & Games', desc: 'Football, athletics and outdoor games on our open grounds, with dedicated playground equipment for younger students.' },
  { icon: FlaskConical, title: 'Science Fairs & Practicals', desc: 'Hands-on experiments and exhibitions in our science laboratories that turn curiosity into understanding.' },
  { icon: Monitor, title: 'Digital & Smart Classes', desc: 'Projector-equipped AC smart classrooms and a computer lab that bring lessons to life.' },
  { icon: Music, title: 'Music, Arts & Culture', desc: 'Cultural programs, music sessions and creative activities that encourage self-expression.' },
  { icon: Users, title: 'Career Guidance', desc: 'Counselling and personality development that prepare students for competitive and professional careers.' },
  { icon: Sparkles, title: 'Celebrations & Events', desc: 'Annual functions, festivals and community events that make campus life memorable.' },
];

export default function Activities() {
  return (
    <main className="relative">
      <Navbar />

      <PageHero
        eyebrow="Student Life · Sunrise Public School"
        title={<>Learning Beyond <span className="text-accent">the Classroom</span></>}
        description="Academic excellence is only half the story. Sports, science fairs, music, cultural programs and career guidance shape confident, well-rounded Sunrisers."
        actions={
          <>
            <a href="#programs" className="inline-flex items-center justify-center gap-2 bg-accent text-medical-primary px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
              Explore Activities <ArrowRight className="w-4 h-4" />
            </a>
            <Link href="/gallery" className="inline-flex items-center justify-center bg-white/10 border border-white/15 text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all">
              View Gallery
            </Link>
          </>
        }
        stats={[
          { value: '6+', label: 'Activity Areas' },
          { value: '1–12', label: 'Grades' },
          { value: '2', label: 'Mediums' },
        ]}
        visual={
          <PhotoCollage
            images={[
              { src: '/img/activities/activity-sports.jpg', alt: 'Students playing football' },
              { src: '/img/activities/activity-science.jpg', alt: 'Science fair project' },
              { src: '/img/activities/activity-music.jpg', alt: 'Music on the lawn' },
            ]}
            badges={[
              { icon: <Trophy className="w-5 h-5" />, title: 'Sports & Games', subtitle: 'Open grounds' },
              { icon: <Music className="w-5 h-5" />, title: 'Music & Arts', subtitle: 'Cultural programs' },
            ]}
          />
        }
      />

      {/* Activity programs */}
      <section id="programs" className="py-20 sm:py-24 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-14">
            <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">What Our Students Do</div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tighter">Programs &amp; Activities</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {programs.map((p, i) => (
              <div key={p.title} className="group relative overflow-hidden p-8 rounded-[2rem] bg-slate-50 border border-slate-100 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-medical-primary/20">
                <div className="absolute inset-0 bg-linear-to-br from-medical-primary to-medical-dark opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute top-6 right-7 text-5xl font-black tracking-tighter text-medical-primary/5 group-hover:text-white/10 transition-colors select-none">0{i + 1}</span>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-medical-light flex items-center justify-center mb-6 text-medical-primary transition-all duration-500 group-hover:bg-accent group-hover:rotate-6">
                    <p.icon className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-black text-medical-dark mb-3 tracking-tight transition-colors group-hover:text-white">{p.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed transition-colors group-hover:text-white/70">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo wall */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">Moments on Campus</div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Activities in Pictures</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 auto-rows-[160px] sm:auto-rows-[220px] lg:auto-rows-[240px] grid-flow-dense gap-3 sm:gap-4">
            {activityPhotos.map((g) => (
              <div key={g.src} className={`group relative overflow-hidden rounded-3xl shadow-lg ${g.tall ? 'row-span-2' : ''}`}>
                <Image src={g.src} alt={g.label} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-medical-dark/80 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 text-white text-sm sm:text-base font-black tracking-tight leading-tight">{g.label}</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-10">
            <Link href="/gallery" className="inline-flex items-center gap-2 text-medical-primary font-black uppercase tracking-widest text-xs hover:text-medical-dark transition-colors">
              View the full campus gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* Nursing college outreach — kept distinct */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="bg-medical-dark rounded-[3rem] p-10 md:p-16 grid lg:grid-cols-2 gap-12 items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-medical-primary/30 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
            <div className="relative z-10">
              <span className="text-accent font-black uppercase tracking-[0.2em] text-xs mb-4 block">College of Nursing</span>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-6 leading-none">Service is Our Student Life</h2>
              <p className="text-white/70 leading-relaxed mb-8">
                For our nursing students, activity means action in the community — participation in community health services and national health programs, rural exposure through CHCs and PHCs, and clinical postings at Zydus Medical College &amp; Hospital and Navadha Hospital. Serving the rural and tribal communities of Dahod builds social responsibility alongside professional competence.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/nursing" className="bg-accent text-medical-primary px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform inline-flex items-center gap-2">
                  <HeartPulse className="w-4 h-4" /> Explore Nursing Programs
                </Link>
              </div>
            </div>
            <div className="relative aspect-4/3 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/10">
              <Image src="/img/nursing-staff.jpeg" alt="Sunrise College of Nursing students and faculty" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTAs />
    </main>
  );
}
