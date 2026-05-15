'use client';
import { CheckCircle2 } from 'lucide-react';

const pillars = [
  'NEP 2020 & UGC Compliant',
  'Industry-Experienced Faculty',
  'Foreign University Collaborations',
  'Full-Pay On-Job Training',
  'Cross-Cultural Internships',
  'Capstone Projects Embedded',
  '24×7 Campus Facilities',
  'Emerging Tech Exposure',
];

export default function About() {
  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-block bg-[#1a56db]/10 border border-[#1a56db]/20 text-[#1a56db] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
              About JG University
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Knowledge beyond
              <span className="block text-[#f5a623]">the pages of books</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-6">
              JG University is a New Age Tech-Driven University offering programmes that evolve as per future industry demand. UGC approved and sponsored by the ASIA Charitable Trust — which has been in education since <span className="text-white font-medium">1965</span>, successfully managing 17 colleges and 3 schools.
            </p>
            <p className="text-white/60 leading-relaxed mb-10">
              Our pedagogy is designed to match everyday challenges while bringing out the academic brilliance of knowledge seekers. We strike an equilibrium between state-of-the-art infrastructure and globally recognised, high-quality education.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {pillars.map(p => (
                <div key={p} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1a56db] mt-0.5 shrink-0" />
                  <span className="text-sm text-white/70">{p}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual mosaic */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-[#0f2040] border border-white/10 rounded-2xl p-6 text-center">
                  <div className="font-display text-5xl font-bold text-white mb-1">60<span className="text-[#f5a623]">+</span></div>
                  <div className="text-sm text-white/40">Years of Excellence</div>
                </div>
                <div className="bg-[#1a56db] rounded-2xl p-6 text-center">
                  <div className="font-display text-5xl font-bold text-white mb-1">17<span className="text-white/60">+</span></div>
                  <div className="text-sm text-white/60">Colleges & Schools</div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-[#f5a623] rounded-2xl p-6 text-center">
                  <div className="font-display text-5xl font-bold text-[#0a1628] mb-1">50<span className="text-[#0a1628]/50">+</span></div>
                  <div className="text-sm text-[#0a1628]/60 font-medium">Programmes</div>
                </div>
                <div className="bg-[#0f2040] border border-white/10 rounded-2xl p-6 text-center">
                  <div className="font-display text-5xl font-bold text-white mb-1">10K<span className="text-[#f5a623]">+</span></div>
                  <div className="text-sm text-white/40">Alumni Network</div>
                </div>
              </div>
            </div>

            {/* Decorative ring */}
            <div className="absolute -inset-8 border border-[#1a56db]/10 rounded-3xl pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
