'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingCTAs from '@/components/FloatingCTAs';
import FAQ from '@/components/FAQ';
import { Mail, Phone, MapPin, Clock, MessageSquare, MessageCircle, Send } from 'lucide-react';
import { motion } from 'motion/react';
import PageHero from '@/components/PageHero';
import SuccessModal from '@/components/SuccessModal';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { site } from '@/lib/site';
import { nameSchema, phoneSchema, emailSchema, digitsOnly } from '@/lib/validation';

const quickContacts = [
  { icon: Phone, title: 'Call Admissions', text: site.phoneDisplay, href: site.phoneHref },
  { icon: MessageCircle, title: 'WhatsApp', text: 'Chat with a counselor', href: site.whatsapp, external: true },
  { icon: Mail, title: 'Email Us', text: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, title: 'Visit Campus', text: 'Delsar, Dahod', href: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Chakaliya Road, Delsar, Dahod, Gujarat 389151'), external: true },
];

const enquiryOptions = ['Nursing College Admission', 'Sunrise Public School Admission', 'Campus Visit', 'Fees & Scholarships', 'Other'] as const;

const enquirySchema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  email: emailSchema,
  enquiryFor: z.enum(enquiryOptions, { message: 'Please select what your enquiry is about' }),
  message: z.string().trim().min(10, 'Please write at least 10 characters').max(1000, 'Message is too long'),
});

type EnquiryData = z.infer<typeof enquirySchema>;

const inputCls = (hasError: boolean) =>
  `w-full bg-slate-50 border rounded-2xl px-6 py-4 focus:ring-2 outline-none transition-all ${
    hasError ? 'border-red-400 focus:ring-red-300' : 'border-slate-200 focus:ring-medical-primary'
  }`;

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<EnquiryData>({
    resolver: zodResolver(enquirySchema),
    mode: 'onTouched',
  });
  const [sent, setSent] = useState<EnquiryData | null>(null);

  const onSubmit = (data: EnquiryData) => {
    setSent(data);
    reset();
  };

  const whatsappHref = sent
    ? `${site.whatsapp}?text=${encodeURIComponent(
        `Hello Sunrise, I have an enquiry.\nName: ${sent.name}\nPhone: +91 ${sent.phone}\nEmail: ${sent.email}\nEnquiry For: ${sent.enquiryFor}\nMessage: ${sent.message}`
      )}`
    : undefined;

  return (
    <main className="relative">
      <Navbar />
      
      <PageHero
        eyebrow="Admissions Helpdesk"
        title={<>Let&apos;s Start a <span className="text-accent">Conversation</span></>}
        description="Have questions about admissions, fees, or courses? Call, WhatsApp, email or visit — we'll help you make the right choice."
        actions={
          <>
            <a href="#enquiry" className="inline-flex items-center justify-center gap-2 bg-accent text-medical-primary px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
              <Send className="w-4 h-4" /> Send an Enquiry
            </a>
            <a href={site.phoneHref} className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/15 text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all">
              <Phone className="w-4 h-4" /> {site.phoneDisplay}
            </a>
          </>
        }
        visual={
          <div className="grid grid-cols-2 gap-4">
            {quickContacts.map((c, i) => (
              <motion.a
                key={c.title}
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noopener noreferrer' : undefined}
                animate={{ y: [0, i % 2 ? 8 : -8, 0] }}
                transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
                className={`group rounded-3xl p-6 border transition-colors ${i === 0 ? 'bg-accent border-accent text-medical-primary' : 'bg-white/[0.07] border-white/10 backdrop-blur-md hover:bg-white/15'}`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${i === 0 ? 'bg-medical-primary text-accent' : 'bg-white/10 text-accent'}`}>
                  <c.icon className="w-6 h-6" />
                </div>
                <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${i === 0 ? 'text-medical-primary/60' : 'text-white/50'}`}>{c.title}</p>
                <p className={`font-black text-sm leading-snug break-words ${i === 0 ? 'text-medical-primary' : 'text-white'}`}>{c.text}</p>
              </motion.a>
            ))}
          </div>
        }
      />

      <section className="py-20 sm:py-24 bg-white relative mb-10 sm:mb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-medical-light p-10 rounded-3xl space-y-10 border border-medical-primary/10">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin className="text-medical-primary w-6 h-6" />
                  </div>
                  <div className="ml-6">
                    <h4 className="text-lg font-bold text-medical-dark mb-1">Campus Address</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {site.address.line1}<br />{site.address.line2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                    <Phone className="text-medical-primary w-6 h-6" />
                  </div>
                  <div className="ml-6">
                    <h4 className="text-lg font-bold text-medical-dark mb-1">Call for Admissions</h4>
                    <a href={site.phoneHref} className="text-slate-600 text-sm block hover:text-medical-primary">{site.phoneDisplay}</a>
                    <a href={site.whatsapp} className="text-slate-600 text-sm hover:text-medical-primary">WhatsApp Available</a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                    <Mail className="text-medical-primary w-6 h-6" />
                  </div>
                  <div className="ml-6">
                    <h4 className="text-lg font-bold text-medical-dark mb-1">Email Support</h4>
                    <a href={`mailto:${site.email}`} className="text-slate-600 text-sm underline break-all hover:text-medical-primary">{site.email}</a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                    <Clock className="text-medical-primary w-6 h-6" />
                  </div>
                  <div className="ml-6">
                    <h4 className="text-lg font-bold text-medical-dark mb-1">Office Hours</h4>
                    <p className="text-slate-600 text-sm">Mon - Sat: 9:00 AM - 5:00 PM</p>
                    <p className="text-slate-600 text-sm text-medical-primary font-bold">Sunday: Open for Admissions Only</p>
                  </div>
                </div>
              </div>

               <div className="bg-slate-900 rounded-3xl p-8 text-white flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mr-4 text-medical-primary">
                       <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold">Instant Support</p>
                      <p className="text-xs text-white/60">Chat with a counselor now</p>
                    </div>
                  </div>
                  <a href={site.whatsapp} className="bg-accent text-medical-primary px-6 py-2 rounded-xl font-bold text-sm">WhatsApp</a>
               </div>
            </div>

            {/* Form */}
            <div id="enquiry" className="lg:col-span-7 scroll-mt-28">
               <div className="p-1 lg:p-10 border border-slate-200 rounded-[2.5rem] bg-white">
                  <h3 className="text-3xl font-bold text-medical-dark mb-2">Send an Enquiry</h3>
                  <p className="text-slate-500 mb-10">Fill the form below and we&apos;ll get back to you within 24 hours.</p>

                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="enq-name" className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Name *</label>
                        <input id="enq-name" {...register('name')} autoComplete="name" placeholder="Your Full Name" aria-invalid={!!errors.name} className={inputCls(!!errors.name)} />
                        {errors.name && <p className="text-red-500 text-xs font-semibold pl-1">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="enq-phone" className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Phone *</label>
                        <div className="relative">
                          <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 font-semibold pointer-events-none">+91</span>
                          <input
                            id="enq-phone"
                            {...register('phone', { onChange: (e) => { e.target.value = digitsOnly(e.target.value); } })}
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            placeholder="10-digit mobile number"
                            aria-invalid={!!errors.phone}
                            className={`${inputCls(!!errors.phone)} pl-16`}
                          />
                        </div>
                        {errors.phone && <p className="text-red-500 text-xs font-semibold pl-1">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="enq-email" className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Email *</label>
                        <input id="enq-email" {...register('email')} type="email" autoComplete="email" placeholder="email@example.com" aria-invalid={!!errors.email} className={inputCls(!!errors.email)} />
                        {errors.email && <p className="text-red-500 text-xs font-semibold pl-1">{errors.email.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="enq-for" className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Enquiry For *</label>
                        <select id="enq-for" {...register('enquiryFor')} defaultValue="" aria-invalid={!!errors.enquiryFor} className={`${inputCls(!!errors.enquiryFor)} appearance-none cursor-pointer`}>
                          <option value="" disabled>Select an option</option>
                          {enquiryOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                        {errors.enquiryFor && <p className="text-red-500 text-xs font-semibold pl-1">{errors.enquiryFor.message}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="enq-msg" className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">How can we help? *</label>
                        <textarea id="enq-msg" {...register('message')} placeholder="Tell us what you're looking for..." rows={5} aria-invalid={!!errors.message} className={inputCls(!!errors.message)} />
                        {errors.message && <p className="text-red-500 text-xs font-semibold pl-1">{errors.message.message}</p>}
                    </div>

                    <button type="submit" disabled={isSubmitting} className="w-full bg-medical-primary hover:bg-medical-dark disabled:opacity-60 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-medical-primary/20 transition-all">
                       {isSubmitting ? 'Sending…' : 'Submit Message'}
                    </button>
                  </form>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="h-[420px] w-full relative overflow-hidden">
        <iframe
          title="Sunrise Group of Education, Dahod location"
          src="https://maps.google.com/maps?q=Chakaliya%20Road%2C%20Delsar%2C%20Dahod%2C%20Gujarat%20389151&t=&z=14&ie=UTF8&iwloc=&output=embed"
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <FAQ />

      <Footer />
      <FloatingCTAs />
      <SuccessModal open={!!sent} onClose={() => setSent(null)} whatsappHref={whatsappHref} />
    </main>
  );
}
