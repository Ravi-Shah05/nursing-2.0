import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingCTAs from '@/components/FloatingCTAs';
import GalleryExplorer from '@/components/GalleryExplorer';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import { Images, Phone, Navigation, MapPin, Clock } from 'lucide-react';
import { site } from '@/lib/site';
import type { Metadata } from 'next';
import { galleryImages } from '@/lib/gallery';

const categoryCount = new Set(galleryImages.map((g) => g.category)).size;
const mapsHref = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Chakaliya Road, Delsar, Dahod, Gujarat 389151');

const mosaic = [
  { src: '/img/gallery/building-front.jpg', alt: 'School building front', span: 'col-span-2 row-span-2' },
  { src: '/img/gallery/science-lab-1.jpg', alt: 'Science lab', span: '' },
  { src: '/img/gallery/classroom-1.jpg', alt: 'Classroom', span: '' },
  { src: '/img/gallery/garden-lawn.jpg', alt: 'Garden lawn', span: '' },
  { src: '/img/gallery/skill-lab-2.jpg', alt: 'Nursing skill lab', span: '' },
  { src: '/img/gallery/playground.jpg', alt: 'Playground', span: '' },
];

export const metadata: Metadata = {
  title: 'Campus Gallery | Sunrise College of Nursing & Schools, Dahod',
  description: 'Explore every corner of the Sunrise campus in Delsar, Dahod — school buildings, classrooms, science & computer labs, student activities, and the College of Nursing.',
};

export default function Gallery() {
  return (
    <main className="relative">
      <Navbar />

      <PageHero
        eyebrow={`Campus Gallery · ${galleryImages.length} Photos`}
        title={<>A Look Inside <span className="text-accent">Our Campus</span></>}
        description="Browse the complete photo collection of our Delsar, Dahod campus — filter by institution or category, and click any photo to view it full-screen."
        actions={
          <a href="#explorer" className="inline-flex items-center justify-center gap-2 bg-accent text-medical-primary px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
            <Images className="w-4 h-4" /> Browse Photos
          </a>
        }
        stats={[
          { value: String(galleryImages.length), label: 'Photos' },
          { value: String(categoryCount), label: 'Categories' },
          { value: '2', label: 'Institutions' },
        ]}
        visual={
          <div className="grid grid-cols-3 grid-rows-3 gap-3 h-[30rem] xl:h-[32rem]">
            {mosaic.map((m) => (
              <div key={m.src} className={`relative overflow-hidden rounded-3xl border-2 border-white/10 shadow-2xl group ${m.span}`}>
                <Image src={m.src} alt={m.alt} fill sizes="25vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-medical-dark/20 group-hover:bg-transparent transition-colors" />
              </div>
            ))}
          </div>
        }
      />

      {/* Explorer */}
      <section id="explorer" className="py-16 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <GalleryExplorer />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="relative overflow-hidden rounded-[2.5rem] sm:rounded-[3rem] bg-medical-dark">
            <Image src="/img/gallery/garden-aerial-1.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
            <div className="absolute inset-0 bg-linear-to-r from-medical-dark via-medical-dark/90 to-medical-primary/60" />
            <div className="relative z-10 grid lg:grid-cols-5 gap-10 items-center p-8 sm:p-12 lg:p-16">
              <div className="lg:col-span-3">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-white/10 border border-white/15 text-accent font-black uppercase tracking-[0.2em] text-[10px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" /> Campus Tours Open
                </span>
                <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tighter leading-none mb-5">
                  Photos are nice. <span className="text-accent">See it for yourself.</span>
                </h2>
                <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                  Parents and students are welcome to visit our campus for a personal tour and admission counselling.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <a href={site.phoneHref} className="inline-flex items-center justify-center gap-2 bg-accent text-medical-primary px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
                    <Phone className="w-4 h-4" /> Book a Campus Visit
                  </a>
                  <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/15 text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all">
                    <Navigation className="w-4 h-4" /> Get Directions
                  </a>
                </div>
              </div>
              <div className="lg:col-span-2 grid gap-4">
                {[
                  { icon: MapPin, title: 'Campus Address', text: `${site.address.line1} ${site.address.line2}` },
                  { icon: Clock, title: 'Visiting Hours', text: 'Mon – Sat · 9:00 AM – 5:00 PM' },
                ].map((c) => (
                  <div key={c.title} className="flex items-start gap-4 rounded-2xl bg-white/[0.07] border border-white/10 backdrop-blur-md p-5">
                    <div className="w-11 h-11 rounded-xl bg-accent text-medical-primary flex items-center justify-center shrink-0">
                      <c.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">{c.title}</p>
                      <p className="text-sm font-bold text-white leading-relaxed">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTAs />
    </main>
  );
}
