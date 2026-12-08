import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingCTAs from '@/components/FloatingCTAs';
import PageHero, { PhotoCollage } from '@/components/PageHero';
import { FlaskConical, Monitor, Library, Bus, Snowflake, ShieldCheck, Trophy, HeartPulse, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const facilityList = [
  {
    title: 'Nursing Practical Labs',
    tag: 'College of Nursing',
    icon: HeartPulse,
    desc: 'Well-equipped nursing skill labs where students practise clinical procedures safely before their hospital postings.',
    points: ['Realistic practice setup', 'Supervised skill practice', 'Prepares for clinical postings'],
    image: '/img/gallery/skill-lab-1.jpg',
  },
  {
    title: 'Science Laboratories',
    tag: 'Physics · Chemistry · Biology',
    icon: FlaskConical,
    desc: 'Modern, fully-equipped science laboratories supporting practical, hands-on learning for our Science students.',
    points: ['Hands-on practicals', 'Science fairs & projects', 'Safe, supervised sessions'],
    image: '/img/science-lab.jpeg',
  },
  {
    title: 'Computer Lab',
    tag: 'Digital Learning',
    icon: Monitor,
    desc: 'A dedicated computer lab enabling digital learning and building essential technology skills for every student.',
    points: ['Individual workstations', 'Digital literacy for all grades', 'Project & research work'],
    image: '/img/computer-lab.jpeg',
  },
  {
    title: 'Smart Classrooms',
    tag: 'AC · Projector Enabled',
    icon: Snowflake,
    desc: 'AC smart classrooms with digital projectors for an engaging, comfortable and modern learning experience.',
    points: ['Air-conditioned comfort', 'Digital projectors', 'Bright, spacious rooms'],
    image: '/img/classroom.jpeg',
  },
];

const amenities = [
  { icon: Library, label: 'Library' },
  { icon: Trophy, label: 'Sports & Culture' },
  { icon: ShieldCheck, label: 'CCTV Security' },
  { icon: Bus, label: 'Transportation' },
  { icon: Sparkles, label: 'Clean Campus' },
  { icon: Monitor, label: 'Digital Projectors' },
  { icon: Snowflake, label: 'AC Classrooms' },
  { icon: FlaskConical, label: 'Vocational Labs' },
];

export default function Facilities() {
  return (
    <main className="relative">
      <Navbar />

      <PageHero
        eyebrow="Campus Infrastructure"
        title={<>A Campus Built <span className="text-accent">for Learning</span></>}
        description="We believe a conducive environment is key to effective learning. Explore the facilities across our Delsar, Dahod campus — designed for both our schools and college of nursing."
        actions={
          <>
            <a href="#facilities" className="inline-flex items-center justify-center gap-2 bg-accent text-medical-primary px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
              Explore Facilities <ArrowRight className="w-4 h-4" />
            </a>
            <Link href="/gallery" className="inline-flex items-center justify-center bg-white/10 border border-white/15 text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all">
              Campus Gallery
            </Link>
          </>
        }
        stats={[
          { value: '4', label: 'Specialised Labs' },
          { value: 'AC', label: 'Smart Classes' },
          { value: 'CCTV', label: 'Secured Campus' },
        ]}
        visual={
          <PhotoCollage
            images={[
              { src: '/img/gallery/building-main.jpg', alt: 'Sunrise campus main building' },
              { src: '/img/science-lab.jpeg', alt: 'Science laboratory' },
              { src: '/img/computer-lab.jpeg', alt: 'Computer lab' },
            ]}
            badges={[
              { icon: <FlaskConical className="w-5 h-5" />, title: 'Modern Labs', subtitle: 'Hands-on learning' },
              { icon: <ShieldCheck className="w-5 h-5" />, title: 'Safe Campus', subtitle: 'CCTV monitored' },
            ]}
          />
        }
      />

      {/* Alternating facility rows */}
      <section id="facilities" className="py-20 sm:py-24 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-20 sm:space-y-28">
          {facilityList.map((f, i) => (
            <div key={f.title} className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center group">
              <div className={`relative ${i % 2 ? 'lg:order-2' : ''}`}>
                <div className={`absolute -inset-3 sm:-inset-4 rounded-[2.75rem] bg-medical-light/50 ${i % 2 ? '-rotate-2' : 'rotate-2'} transition-transform duration-700 group-hover:rotate-0`} />
                <div className="relative aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <Image src={f.image} alt={f.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-medical-dark/50 to-transparent" />
                  <span className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur text-[10px] font-black uppercase tracking-widest text-medical-primary">{f.tag}</span>
                </div>
              </div>
              <div className={i % 2 ? 'lg:order-1' : ''}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-medical-primary text-accent flex items-center justify-center shadow-lg shadow-medical-primary/20">
                    <f.icon className="w-7 h-7" />
                  </div>
                  <span className="text-5xl font-black text-medical-primary/10 tracking-tighter">0{i + 1}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-medical-dark tracking-tighter mb-4">{f.title}</h2>
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6 max-w-xl">{f.desc}</p>
                <ul className="space-y-3">
                  {f.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-medical-primary shrink-0" /> {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Amenities */}
      <section className="py-20 sm:py-24 bg-medical-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-14">
            <div className="text-medical-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4">Everyday Comforts</div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tighter">More on Campus</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {amenities.map((item) => (
              <div key={item.label} className="group bg-white p-6 sm:p-8 rounded-[2rem] text-center border border-medical-primary/5 flex flex-col items-center transition-all duration-300 hover:bg-medical-primary hover:-translate-y-1 hover:shadow-2xl hover:shadow-medical-primary/20">
                <div className="w-14 h-14 rounded-2xl bg-medical-light flex items-center justify-center mb-4 transition-colors group-hover:bg-accent">
                  <item.icon className="w-7 h-7 text-medical-primary" />
                </div>
                <span className="font-black text-medical-dark uppercase tracking-widest text-[10px] sm:text-[11px] transition-colors group-hover:text-white">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTAs />
    </main>
  );
}
