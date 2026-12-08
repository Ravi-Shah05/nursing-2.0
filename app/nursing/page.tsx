import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingCTAs from '@/components/FloatingCTAs';
import Courses from '@/components/Courses';
import { Hospital, BrainCircuit, UserCheck, BookOpen, ArrowRight, ClipboardEdit, FileCheck2, MessagesSquare, BadgeCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';

const joinSteps = [
  { icon: ClipboardEdit, title: 'Apply Online / Visit Campus', desc: 'Fill the enquiry form or visit our Delsar, Dahod campus for a personalized counseling session.' },
  { icon: FileCheck2, title: 'Document Verification', desc: 'Our team verifies your 10th and 12th certificates for course eligibility.' },
  { icon: MessagesSquare, title: 'Counseling & Interaction', desc: 'A short interaction with our principal to understand your career goals.' },
  { icon: BadgeCheck, title: 'Secure Your Seat', desc: 'Complete the registration to confirm your admission for the current session.' },
];

export default function Nursing() {
  return (
    <main className="relative">
      <Navbar />

      {/* Hero Subpage */}
      <section className="bg-medical-primary pt-40 pb-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-accent font-black uppercase tracking-[0.2em] text-xs mb-6 block">Sunrise College of Nursing · Dahod</span>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-white leading-tight">Professional Nursing Careers</h1>
            <p className="text-xl text-medical-light mb-10 leading-relaxed font-bold">
              Approved by the Gujarat Nursing Council and affiliated to Shri Govind Guru University. Modern skill labs, clinical training at Zydus &amp; Navadha hospitals, and dedicated admission support.
            </p>
            <div className="flex flex-wrap gap-4">
               <Link href="/contact" className="bg-accent text-medical-primary px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform">
                 Check Eligibility
               </Link>
               <a href={site.phoneHref} className="bg-white/10 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all">
                 Call {site.phoneDisplay}
               </a>
            </div>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 hidden lg:block">
            <Image
              src="/img/nursing-staff.jpeg"
              alt="Sunrise nursing students and faculty"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <Courses />

      {/* Training Section */}
      <section className="py-24 bg-medical-light/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-20">
             <h2 className="text-4xl font-bold text-medical-dark mb-4 font-heading">Clinical Training &amp; Exposure</h2>
             <p className="text-slate-600 max-w-2xl mx-auto">We bridge the gap between classroom theory and hospital reality through established healthcare partnerships.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Zydus Hospital Training", icon: Hospital, desc: "Comprehensive clinical training across multiple specialties at Zydus Medical College & Hospital, Dahod." },
              { title: "Psychiatric Nursing", icon: BrainCircuit, desc: "Specialized psychiatric nursing training in association with Navadha Hospital." },
              { title: "Community Health", icon: UserCheck, desc: "Rural and community exposure through CHCs and PHCs for real-world experience." },
              { title: "Modern Skill Labs", icon: BookOpen, desc: "Well-equipped nursing skill labs to practise procedures safely before clinical postings." }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:border-medical-primary transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-medical-light flex items-center justify-center mb-6 group-hover:bg-medical-primary transition-colors">
                  <feature.icon className="w-7 h-7 text-medical-primary group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-medical-dark mb-3">{feature.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Flow */}
      <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
        <div aria-hidden className="absolute -top-24 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-medical-light/30 blur-[140px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative">
          <div className="text-center mb-16 sm:mb-20">
            <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">Admissions 2026-27</div>
            <h2 className="text-3xl sm:text-5xl font-black text-medical-dark tracking-tighter mb-4">How to Join</h2>
            <p className="text-slate-500 max-w-xl mx-auto">A simple 4-step admission process — our counselors guide you at every step.</p>
          </div>

          <div className="relative">
            {/* connector: horizontal on lg, vertical below */}
            <div aria-hidden className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-1 rounded-full bg-linear-to-r from-medical-light via-medical-primary to-accent" />
            <div aria-hidden className="lg:hidden absolute top-0 bottom-0 left-10 w-1 rounded-full bg-linear-to-b from-medical-light via-medical-primary to-accent" />

            <ol className="grid lg:grid-cols-4 gap-8 lg:gap-6">
              {joinSteps.map((item, i) => (
                <li key={item.title} className="relative flex lg:flex-col items-start lg:items-center gap-6 lg:gap-0 group">
                  <div className="relative z-10 shrink-0 w-20 h-20 rounded-3xl bg-medical-primary text-accent flex items-center justify-center shadow-xl shadow-medical-primary/30 ring-8 ring-white transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-6">
                    <item.icon className="w-9 h-9" />
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-medical-primary text-xs font-black flex items-center justify-center ring-4 ring-white">{i + 1}</span>
                  </div>
                  <div className="flex-1 lg:mt-8 w-full bg-slate-50 border border-slate-100 rounded-3xl p-6 lg:text-center transition-all duration-300 group-hover:bg-white group-hover:shadow-2xl group-hover:shadow-medical-primary/10 group-hover:border-medical-primary/20">
                    <p className="text-[10px] font-black uppercase tracking-widest text-accent-dark mb-2">Step 0{i + 1}</p>
                    <h4 className="text-lg font-black text-medical-dark tracking-tight mb-2">{item.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="w-full sm:w-auto bg-medical-primary text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-medical-dark transition-all inline-flex items-center justify-center gap-3 shadow-xl shadow-medical-primary/20">
              Begin Your Application <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={site.phoneHref} className="w-full sm:w-auto bg-white border border-slate-200 text-medical-dark px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:border-medical-primary transition-all inline-flex items-center justify-center">
              Talk to a Counselor
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTAs />
    </main>
  );
}
