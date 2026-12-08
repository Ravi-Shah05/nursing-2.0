'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Plus, Minus, Search, HelpCircle, BookOpen, GraduationCap, Building2, Wallet } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';
import PageHero from '@/components/PageHero';

const faqData = [
  {
    category: 'Admissions',
    icon: <GraduationCap className="w-6 h-6" />,
    questions: [
      {
        id: 'adm-1',
        question: 'What are the eligibility criteria for B.Sc. Nursing?',
        answer: 'Candidates must have passed 10+2 (Science) with Physics, Chemistry, Biology and English, with the minimum marks prescribed by the Indian Nursing Council and Gujarat Nursing Council norms.'
      },
      {
        id: 'adm-2',
        question: 'How can I apply for admission?',
        answer: 'You can submit the enquiry form on this website, call our admission helpline, or visit our campus at Delsar, Dahod for direct counselling and registration. Admission is guided as per council norms.'
      },
      {
        id: 'adm-3',
        question: 'What documents are required for admission?',
        answer: 'Typically 10th & 12th mark-sheets, Transfer Certificate (TC), Migration Certificate, Character Certificate, Aadhaar Card, passport-size photographs, and Caste Certificate (if applicable). Our team will guide you on the exact list.'
      },
    ]
  },
  {
    category: 'Courses',
    icon: <BookOpen className="w-6 h-6" />,
    questions: [
      {
        id: 'crs-1',
        question: 'What nursing programs do you offer?',
        answer: 'We offer M.Sc. Nursing (2 years), P.B.B.Sc. Nursing (2 years), B.Sc. Nursing (4 years), GNM (3 years), ANM (2 years), and D.M.L.T (2 years) — conducted per Indian Nursing Council & Gujarat Nursing Council guidelines and affiliated to Shri Govind Guru University.'
      },
      {
        id: 'crs-2',
        question: 'Is clinical training included in the curriculum?',
        answer: 'Yes. Clinical practical training is a vital part of the curriculum. Students undergo rotations at Zydus Medical College & Hospital, Navadha Hospital, and community & primary health centers (CHCs/PHCs).'
      },
      {
        id: 'crs-3',
        question: 'Is the college recognized and affiliated?',
        answer: 'The college is recognized by the Government of Gujarat, approved by the Gujarat Nursing Council, Ahmedabad, and academically affiliated to Shri Govind Guru University, Godhra.'
      }
    ]
  },
  {
    category: 'Campus Life',
    icon: <Building2 className="w-6 h-6" />,
    questions: [
      {
        id: 'cmp-1',
        question: 'Is the campus safe and secure?',
        answer: 'Yes. Our Delsar, Dahod campus is a safe and student-friendly environment with CCTV surveillance and professional staff supervision.'
      },
      {
        id: 'cmp-2',
        question: 'Is transport available?',
        answer: 'Yes, transportation is available for students. Please contact the office for details of available routes and timings.'
      },
      {
        id: 'cmp-3',
        question: 'What facilities are available on campus?',
        answer: 'The campus includes AC smart classrooms, digital projectors, science laboratories, a computer lab, library, nursing practical labs, and sports & cultural activities.'
      }
    ]
  },
  {
    category: 'Fees & Schooling',
    icon: <Wallet className="w-6 h-6" />,
    questions: [
      {
        id: 'fee-1',
        question: 'What is the fee structure for different programs?',
        answer: 'The fee structure varies by program. Please contact our admission office at ' + site.phoneDisplay + ' for a detailed breakdown of the tuition and other charges.'
      },
      {
        id: 'fee-2',
        question: 'Do you also run schools?',
        answer: 'Yes. Sunrise Public School offers English & Gujarati medium education from Grade 1 to 8, and New Sunrise Public School covers Grades 9 to 12 with Science, Commerce and Arts streams.'
      },
      {
        id: 'fee-3',
        question: 'Do you offer coaching for higher secondary?',
        answer: 'Yes. Science students (Classes 11 & 12) are coached in collaboration with Gyan Manjari Classes, Bhavnagar, and Commerce students receive CA/CS/CPA foundation preparation with Navkar Institute, Ahmedabad.'
      }
    ]
  }
];

const totalQuestions = faqData.reduce((n, c) => n + c.questions.length, 0);

export default function FAQPage() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredFaqs = faqData.map(cat => ({
    ...cat,
    questions: cat.questions.filter(q => 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
      q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(cat => 
    (activeCategory === 'All' || cat.category === activeCategory) && 
    cat.questions.length > 0
  );

  const categories = ['All', ...faqData.map(cat => cat.category)];

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      
      <PageHero
        align="center"
        nextBg="white"
        eyebrow="Support Center"
        title={<>Frequently Asked <span className="text-accent">Questions</span></>}
        description="Quick answers about admissions, courses, campus life and fees — for both the College of Nursing and Sunrise Public School."
        stats={[
          { value: String(totalQuestions), label: 'Answers' },
          { value: String(faqData.length), label: 'Topics' },
          { value: '24h', label: 'Callback' },
        ]}
      >
        <div className="max-w-2xl mx-auto relative group">
          <Search className="absolute z-10 pointer-events-none left-5 sm:left-6 top-1/2 -translate-y-1/2 text-white/50 group-focus-within:text-accent transition-colors h-5 w-5" />
          <input
            type="search"
            aria-label="Search questions"
            placeholder="Search admissions, courses, fees..."
            className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 sm:py-5 pl-14 sm:pl-16 pr-6 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent/60 focus:bg-white/15 transition-all text-base sm:text-lg font-medium backdrop-blur-md shadow-2xl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </PageHero>

      {/* Category Pills */}
      <section className="py-5 sm:py-8 bg-white border-b border-slate-100 sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex sm:flex-wrap sm:justify-center gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-6 sm:px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                    ? 'bg-medical-primary text-white shadow-xl shadow-medical-primary/20 scale-105' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
          {filteredFaqs.length > 0 ? (
            <div className="space-y-16">
              {filteredFaqs.map((cat, catIdx) => (
                <div key={cat.category} className="space-y-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-medical-primary/10 rounded-2xl flex items-center justify-center text-medical-primary">
                      {cat.icon}
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">{cat.category}</h2>
                  </div>
                  
                  <div className="space-y-4">
                    {cat.questions.map((q) => (
                      <div 
                        key={q.id} 
                        className={`group border rounded-3xl transition-all duration-300 overflow-hidden ${
                          activeId === q.id 
                            ? 'border-medical-primary bg-white shadow-2xl shadow-medical-primary/5' 
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <button
                          onClick={() => setActiveId(activeId === q.id ? null : q.id)}
                          className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-6"
                        >
                          <span className={`text-lg md:text-xl font-bold tracking-tight transition-colors ${
                            activeId === q.id ? 'text-medical-primary' : 'text-slate-800'
                          }`}>
                            {q.question}
                          </span>
                          <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                            activeId === q.id ? 'bg-medical-primary text-white rotate-180' : 'bg-slate-100 text-slate-500'
                          }`}>
                             {activeId === q.id ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                          </div>
                        </button>
                        
                        <AnimatePresence>
                          {activeId === q.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: 'easeInOut' }}
                            >
                              <div className="px-8 pb-8 text-slate-600 text-lg leading-relaxed font-medium">
                                <div className="pt-2 border-t border-slate-100">
                                  {q.answer}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <HelpCircle className="w-16 h-16 text-slate-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-2">No matching questions found</h3>
              <p className="text-slate-500">Try adjusting your search or category filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions? */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="bg-medical-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-700"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">Still have questions?</h2>
              <p className="text-white/80 text-xl max-w-2xl mx-auto mb-10 font-bold leading-relaxed">
                Our support team is always here to help you. Reach out to us via call or visit our campus for personal counseling.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <a
                  href={site.phoneHref}
                  className="bg-medical-dark text-white px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-medical-dark/20 flex items-center"
                >
                  Call Admissions: {site.phoneDisplay}
                </a>
                <a 
                  href="/contact"
                  className="bg-white text-medical-primary px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-slate-50 transition-all shadow-xl shadow-medical-primary/20"
                >
                  Visit Contact Page
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
