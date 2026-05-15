'use client';
import { Layers, Zap, Globe, FlaskConical, Briefcase, BookMarked } from 'lucide-react';

const strengths = [
  {
    icon: Layers,
    title: 'Interdisciplinary Learning',
    desc: 'Students from diverse backgrounds collaborate, ideate, and solve real problems using different conceptual frameworks.',
    color: '#3b82f6',
  },
  {
    icon: Zap,
    title: 'Immersive & Experiential',
    desc: 'Live industry projects, hackathons, and hands-on labs develop the skills employers actually need.',
    color: '#f5a623',
  },
  {
    icon: Globe,
    title: 'Global Collaborations',
    desc: 'Partnerships with foreign universities for curriculum co-design, student exchange, and dual certifications.',
    color: '#10b981',
  },
  {
    icon: FlaskConical,
    title: 'IIoT & R&D Labs',
    desc: 'State-of-the-art labs including Industrial IoT, incubation centres, and a tech-enabled library.',
    color: '#8b5cf6',
  },
  {
    icon: Briefcase,
    title: 'Placement & Internships',
    desc: 'Full-pay on-the-job training and cross-cultural, cross-sectoral internship opportunities for all students.',
    color: '#ef4444',
  },
  {
    icon: BookMarked,
    title: 'Whole-Brain Pedagogy',
    desc: 'Curriculum that empowers future-proof technical skills while moulding students into creative thinkers.',
    color: '#ec4899',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-28 relative overflow-hidden">
      {/* Decorative horizontal line */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left sticky label */}
          <div className="lg:sticky lg:top-32">
            <div className="inline-block bg-[#1a56db]/10 border border-[#1a56db]/20 text-[#1a56db] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
              Why JG University
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Built for the <span className="text-[#f5a623]">leaders</span> of tomorrow
            </h2>
            <p className="text-white/50 leading-relaxed mb-8">
              We don&apos;t just teach — we transform. Every element of the JG experience is designed to create confident, capable, globally-minded professionals.
            </p>

            {/* Mini stat cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { num: '100%', label: 'Wi-Fi campus' },
                { num: 'IBM', label: 'Industry partner' },
                { num: 'ISRO', label: 'Research partner' },
                { num: 'NEP 2020', label: 'Compliant' },
              ].map(s => (
                <div key={s.label} className="bg-[#0f2040] border border-white/8 rounded-xl p-4">
                  <div className="font-display text-xl font-bold text-[#f5a623] mb-0.5">{s.num}</div>
                  <div className="text-xs text-white/40">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right grid */}
          <div className="grid gap-4">
            {strengths.map(({ icon: Icon, title, desc, color }) => (
              <div
                key={title}
                className="card-hover group flex gap-5 bg-[#0f2040]/60 border border-white/8 rounded-2xl p-6 backdrop-blur-sm"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1.5 group-hover:text-[#f5a623] transition-colors">{title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
