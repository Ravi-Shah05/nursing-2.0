import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingCTAs from '@/components/FloatingCTAs';
import { Snowflake, ArrowRight, Target, Heart, Atom, Calculator, Palette, Languages } from 'lucide-react';
import PageHero, { PhotoCollage } from '@/components/PageHero';
import SchoolWhyChoose from '@/components/SchoolWhyChoose';
import Image from 'next/image';
import Link from 'next/link';
import { site, schoolLeadership } from '@/lib/site';

const institutions = [
  {
    name: 'Sunrise Public School',
    grades: 'Grades 1 to 8',
    image: '/img/gallery/students-entrance.jpg',
    desc: 'English & Gujarati medium primary education in a safe, student-friendly environment with experienced faculty and smart classrooms.',
    tags: ['English Medium', 'Gujarati Medium', 'Smart Classrooms'],
  },
  {
    name: 'New Sunrise Public School',
    grades: 'Grades 9 to 12',
    image: '/img/gallery/building-front.jpg',
    desc: 'Secondary & Higher Secondary education (English & Gujarati medium) with Science, Commerce and Arts streams and career-oriented coaching.',
    tags: ['Science', 'Commerce', 'Arts'],
  },
];

const streams = [
  { name: 'Science', icon: Atom, desc: 'PCB / PCM foundation with expert coaching for medical & engineering aspirations.' },
  { name: 'Commerce', icon: Calculator, desc: 'Strong base for CA, CS & CPA with professional foundation preparation.' },
  { name: 'Arts', icon: Palette, desc: 'Humanities stream nurturing language, social science & creative careers.' },
];

const collaborations = [
  { partner: 'Gyan Manjari Classes, Bhavnagar', for: 'Science (Classes 11 & 12)', desc: 'Expert guidance and result-oriented preparation for Science students — English & Gujarati medium.' },
  { partner: 'Navkar Institute, Ahmedabad', for: 'Commerce (Classes 11 & 12)', desc: 'Professional coaching and foundation preparation for CA, CS & CPA — English & Gujarati medium.' },
];


export default function School() {
  return (
    <main className="relative">
      <Navbar />

      <PageHero
        eyebrow="Sunrise Public School · Grades 1 to 12"
        title={<>Learning Today. <span className="text-accent">Leading Tomorrow.</span></>}
        description="At Sunrise Public School, every child deserves quality education, modern facilities, and opportunities to build a successful future — shaping young minds from Primary to Higher Secondary through academic excellence and holistic development."
        actions={
          <>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-accent text-medical-primary px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
              Register Today <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={site.phoneHref} className="inline-flex items-center justify-center bg-white/10 border border-white/15 text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all">
              Call {site.phoneDisplay}
            </a>
          </>
        }
        stats={[
          { value: '1–12', label: 'Grades' },
          { value: '2', label: 'Mediums' },
          { value: '3', label: 'Streams' },
        ]}
        visual={
          <PhotoCollage
            images={[
              { src: '/img/campus-school.jpeg', alt: 'Sunrise Public School campus building' },
              { src: '/img/classroom.jpeg', alt: 'Smart classroom' },
              { src: '/img/science-lab.jpeg', alt: 'Science laboratory' },
            ]}
            badges={[
              { icon: <Languages className="w-5 h-5" />, title: 'English & Gujarati', subtitle: 'Medium' },
              { icon: <Snowflake className="w-5 h-5" />, title: 'AC Smart Classes', subtitle: 'Digital learning' },
            ]}
          />
        }
      />

      {/* Our Institutions */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-14 sm:mb-16">
            <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">One Educational Family</div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tighter">Our Institutions</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {institutions.map((inst) => (
              <div key={inst.name} className="group rounded-[2.5rem] overflow-hidden bg-white border border-slate-100 shadow-xl shadow-slate-200/50 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-medical-primary/15">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image src={inst.image} alt={inst.name} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-medical-dark/80 via-medical-dark/10 to-transparent" />
                  <span className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-accent text-medical-primary text-[10px] font-black uppercase tracking-widest shadow-lg">{inst.grades}</span>
                  <h3 className="absolute bottom-5 left-6 right-6 text-2xl sm:text-3xl font-black text-white tracking-tight">{inst.name}</h3>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-slate-600 leading-relaxed mb-5">{inst.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {inst.tags.map((t) => (
                      <span key={t} className="px-3 py-1.5 rounded-full bg-medical-light/50 text-medical-primary text-[10px] font-black uppercase tracking-widest">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Streams */}
          <div className="mt-16 text-center mb-10">
            <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">Classes 11 &amp; 12</div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tighter">Choose Your Stream</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
            {streams.map((st) => (
              <div key={st.name} className="group relative overflow-hidden p-8 rounded-[2rem] bg-slate-50 border border-slate-100 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-medical-primary/20">
                <div className="absolute inset-0 bg-linear-to-br from-medical-primary to-medical-dark opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-medical-light text-medical-primary flex items-center justify-center mb-6 transition-all duration-500 group-hover:bg-accent group-hover:rotate-6">
                    <st.icon className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-black text-medical-dark mb-3 tracking-tight transition-colors group-hover:text-white">{st.name}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed transition-colors group-hover:text-white/70">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* School Vision & Mission */}
          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <div className="bg-medical-light/40 p-10 rounded-[2.5rem] border border-medical-primary/10">
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm">
                <Target className="w-7 h-7 text-medical-primary" />
              </div>
              <h3 className="text-2xl font-black text-medical-dark mb-4 tracking-tight">Our Vision</h3>
              <p className="text-slate-700 leading-relaxed">To become one of the most trusted educational institutions by providing quality education, values, innovation, and career-oriented learning.</p>
            </div>
            <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm">
                <Heart className="w-7 h-7 text-accent-dark" />
              </div>
              <h3 className="text-2xl font-black text-medical-dark mb-4 tracking-tight">Our Mission</h3>
              <ul className="space-y-2.5 text-slate-700 leading-relaxed text-sm">
                <li>• Deliver academic excellence.</li>
                <li>• Develop confident and responsible citizens.</li>
                <li>• Encourage creativity and innovation.</li>
                <li>• Prepare students for higher education and successful careers.</li>
                <li>• Promote discipline, ethics, and lifelong learning.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <SchoolWhyChoose />

      {/* Gallery strip */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">Modern Infrastructure</div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Our Campus</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { src: '/img/classroom.jpeg', label: 'Bright Classrooms' },
              { src: '/img/science-lab.jpeg', label: 'Science Laboratory' },
              { src: '/img/computer-lab.jpeg', label: 'Computer Lab' },
            ].map((g) => (
              <div key={g.src} className="relative aspect-4/3 rounded-[2rem] overflow-hidden shadow-lg group">
                <Image src={g.src} alt={g.label} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-linear-to-t from-medical-dark/70 to-transparent" />
                <span className="absolute bottom-6 left-6 text-white font-black tracking-tight text-lg">{g.label}</span>
              </div>
            ))}
          </div>
          <p className="text-center mt-10">
            <Link href="/gallery" className="inline-flex items-center gap-2 text-medical-primary font-black uppercase tracking-widest text-xs hover:text-medical-dark transition-colors">
              Explore the full campus gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* Student Activities teaser */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">Beyond Academics</div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Student Life at Sunrise</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { src: '/img/activities/activity-sports.jpg', label: 'Sports & Games' },
              { src: '/img/activities/activity-science.jpg', label: 'Science Fairs' },
              { src: '/img/activities/activity-music.jpg', label: 'Music & Arts' },
              { src: '/img/activities/activity-smartclass.jpg', label: 'Smart Classes' },
            ].map((g) => (
              <Link key={g.src} href="/activities" className="relative aspect-3/4 rounded-[2rem] overflow-hidden shadow-lg group block">
                <Image src={g.src} alt={g.label} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-linear-to-t from-medical-dark/75 to-transparent" />
                <span className="absolute bottom-5 left-5 right-5 text-white font-black tracking-tight">{g.label}</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/activities" className="inline-flex items-center gap-3 bg-medical-primary text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-medical-dark transition-all shadow-xl shadow-medical-primary/20">
              Explore Student Activities <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Academic Collaborations */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">Result-Oriented Preparation</div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Academic Collaborations</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {collaborations.map((c) => (
              <div key={c.partner} className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
                <p className="text-[10px] uppercase font-black tracking-widest text-accent-dark mb-3">{c.for}</p>
                <h3 className="text-2xl font-black text-medical-dark mb-4">{c.partner}</h3>
                <p className="text-slate-600 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Leadership */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">From the Desk of Our Leaders</div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">School Leadership</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {schoolLeadership.map((leader) => (
              <div key={leader.name} className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-6 items-start">
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 border-2 border-white shadow-md bg-medical-light">
                  <Image src={leader.photo} alt={leader.name} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="text-lg font-black text-medical-dark tracking-tight leading-none">{leader.name}</h4>
                  <p className="text-medical-primary font-bold text-xs uppercase tracking-widest mt-2 mb-4">{leader.role}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{leader.message}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Faculty group photos */}
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {[
              { src: '/img/english-staff.jpeg', label: 'English Medium Faculty' },
              { src: '/img/gujarati-staff.jpeg', label: 'Gujarati Medium Faculty' },
            ].map((f) => (
              <div key={f.src} className="relative aspect-video rounded-[2rem] overflow-hidden shadow-lg group">
                <Image src={f.src} alt={f.label} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-medical-dark/70 to-transparent" />
                <span className="absolute bottom-6 left-6 text-white font-black tracking-tight text-lg">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities CTA Section */}
      <section className="py-24 bg-medical-primary text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center relative z-10">
           <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8">Giving Your Child the Best Start</h2>
           <p className="text-white/80 max-w-xl mx-auto mb-12 text-lg">Parents and students are welcome to visit our campus for counselling and admission guidance.</p>
           <Link href="/contact" className="inline-flex items-center gap-3 bg-accent text-medical-primary px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-2xl transition-all hover:scale-105 active:scale-95">
             Book a Visit Now <ArrowRight className="w-4 h-4" />
           </Link>
           <p className="mt-8 text-white/60 text-sm font-bold">
             or call <a href={site.phoneHref} className="text-accent hover:underline">{site.phoneDisplay}</a>
           </p>
        </div>
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <div className="grid grid-cols-6 h-full w-full gap-4 p-4">
              {[...Array(24)].map((_, i) => (
                <div key={i} className="border border-white/20 rounded-2xl rotate-45" />
              ))}
           </div>
        </div>
      </section>

      <Footer />
      <FloatingCTAs />
    </main>
  );
}
