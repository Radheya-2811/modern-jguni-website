'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Jigardan Gadhvi',
    role: 'Celebrity Singer',
    initials: 'JG',
    color: '#f5a623',
    quote: 'JG shaped me into who I am today. The faculty were more than just teachers — they served as mentors who supported me at every step. The values and discipline I imbibed here continue to guide me even now.',
    program: 'Alumni',
  },
  {
    name: 'Yatendra Sinh Joddha',
    role: 'Technical Lead, Tata Consultancy Services',
    initials: 'YJ',
    color: '#3b82f6',
    quote: 'The BCA programme gave me a strong IT foundation. The hands-on training and focus on the latest technologies prepared me for real-world challenges at TCS. I draw on JG knowledge every single day.',
    program: 'BCA Graduate',
  },
  {
    name: 'Krishna Soni',
    role: 'Assistant Manager, ICICI Bank',
    initials: 'KS',
    color: '#10b981',
    quote: 'The Management programme offers cutting-edge course design and top-notch industry teachers. JG placed a strong emphasis on personality development alongside academics, which helped me build a fulfilling career.',
    program: 'BBA Graduate',
  },
  {
    name: 'Disha Thaker',
    role: 'Project Associate, Cognizant',
    initials: 'DT',
    color: '#8b5cf6',
    quote: 'The emphasis on practical learning through projects and the dedication to staying current with computer science developments has been invaluable. JG prepared me for everything I face professionally.',
    program: 'BCA Graduate',
  },
  {
    name: 'Parth Raval',
    role: 'Creative Producer, Colors Gujarati',
    initials: 'PR',
    color: '#ec4899',
    quote: 'My education at JG played a pivotal role in shaping my career. The demanding academic programme, top-notch teachers, and practical learning through internships gave me invaluable hands-on experience.',
    program: 'Alumni',
  },
  {
    name: 'Aayushi Gor',
    role: 'HR Trainer, Godrej & Boyce',
    initials: 'AG',
    color: '#ef4444',
    quote: 'My time at JG enriched my life in countless ways. The faculty challenged us to think critically, communicate effectively, and work collaboratively — skills that have been invaluable in my HR career.',
    program: 'BBA Graduate',
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx(i => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx(i => (i + 1) % testimonials.length);
  const t = testimonials[idx];

  return (
    <section id="testimonials" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0f2040]/30 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-[#1a56db]/10 border border-[#1a56db]/20 text-[#1a56db] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-4">
            Alumni Testimonials
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold">
            Stories that <span className="text-[#f5a623]">inspire</span>
          </h2>
        </div>

        {/* Featured testimonial */}
        <div className="bg-[#0f2040]/70 border border-white/10 rounded-3xl p-10 lg:p-14 backdrop-blur-sm relative mb-8">
          <Quote className="absolute top-8 right-10 w-16 h-16 text-white/5" />

          <div className="flex items-center gap-4 mb-8">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-display font-bold shrink-0"
              style={{ background: `${t.color}20`, color: t.color }}
            >
              {t.initials}
            </div>
            <div>
              <div className="font-display text-xl font-bold text-white">{t.name}</div>
              <div className="text-sm" style={{ color: t.color }}>{t.role}</div>
              <div className="text-xs text-white/30 mt-0.5">{t.program}</div>
            </div>
          </div>

          <blockquote className="font-display text-xl lg:text-2xl text-white/80 leading-relaxed italic">
            &ldquo;{t.quote}&rdquo;
          </blockquote>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`rounded-full transition-all duration-200 ${
                    i === idx ? 'w-6 h-2 bg-[#f5a623]' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 flex items-center justify-center text-white/60 hover:text-white transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-[#1a56db] hover:bg-[#1e65f0] flex items-center justify-center text-white transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mini cards row */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
          {testimonials.map((t2, i) => (
            <button
              key={t2.name}
              onClick={() => setIdx(i)}
              className={`p-3 rounded-xl border text-center transition-all duration-200 ${
                i === idx
                  ? 'border-[#f5a623]/50 bg-[#f5a623]/10'
                  : 'border-white/6 bg-[#0f2040]/40 hover:border-white/20'
              }`}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold mx-auto mb-1.5"
                style={{ background: `${t2.color}20`, color: t2.color }}
              >
                {t2.initials}
              </div>
              <div className="text-xs text-white/50 truncate">{t2.name.split(' ')[0]}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
