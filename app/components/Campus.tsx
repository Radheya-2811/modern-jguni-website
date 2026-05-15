'use client';
import { Wifi, FlaskConical, Library, Cpu, Users, Sun } from 'lucide-react';

const facilities = [
  { icon: FlaskConical, label: 'IIoT Lab', desc: 'Industrial Internet of Things research lab' },
  { icon: Cpu, label: 'R&D + Incubation', desc: 'Innovation hub for student startups' },
  { icon: Library, label: 'Tech-Enabled Library', desc: 'Digital resources available 24×7' },
  { icon: Wifi, label: 'Wi-Fi Campus', desc: 'High-speed connectivity everywhere' },
  { icon: Users, label: 'Seminar Halls', desc: 'Industry connect & guest lectures' },
  { icon: Sun, label: 'Green Campus', desc: 'Sustainable & eco-friendly environment' },
];

export default function Campus() {
  return (
    <section id="campus" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-block bg-[#1a56db]/10 border border-[#1a56db]/20 text-[#1a56db] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-4">
            Campus Life
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            A campus built for <span className="text-[#f5a623]">brilliance</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            State-of-the-art infrastructure designed to fuel innovation, collaboration, and personal growth.
          </p>
        </div>

        {/* Visual layout */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Large feature card */}
          <div className="lg:col-span-2 bg-gradient-to-br from-[#1a56db]/30 to-[#0f2040] border border-[#1a56db]/20 rounded-3xl p-10 relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-[#f5a623] text-[#0a1628] text-xs font-bold px-3 py-1.5 rounded-full mb-6">
                ✦ Ahmedabad, Gujarat
              </div>
              <h3 className="font-display text-3xl font-bold text-white mb-4 leading-tight">
                Modern campus in<br />the heart of Gujarat
              </h3>
              <p className="text-white/50 leading-relaxed mb-8 max-w-md">
                Sprawling infrastructure across Ahmedabad — fully Wi-Fi enabled, with dedicated labs, a tech-enabled library, incubation centre, sports facilities, and 24×7 access for students and faculty.
              </p>
              <div className="flex gap-6">
                {[['1965', 'Est.'], ['17+', 'Colleges'], ['3', 'Schools']].map(([num, lab]) => (
                  <div key={lab}>
                    <div className="font-display text-2xl font-bold text-[#f5a623]">{num}</div>
                    <div className="text-xs text-white/40">{lab}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side card */}
          <div className="bg-[#0f2040] border border-white/8 rounded-3xl p-8 flex flex-col justify-center">
            <div className="text-4xl mb-4">🏛️</div>
            <h3 className="font-display text-xl font-bold text-white mb-3">ASIA Charitable Trust</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              JG University is sponsored by the ASIA Charitable Trust — a legacy of educational excellence since 1965, managing institutions that have shaped thousands of careers.
            </p>
          </div>
        </div>

        {/* Facilities grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {facilities.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="card-hover group bg-[#0f2040]/60 border border-white/8 rounded-2xl p-5 text-center">
              <div className="w-12 h-12 rounded-xl bg-[#1a56db]/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-[#1a56db]/20 transition-colors">
                <Icon className="w-5 h-5 text-[#1a56db]" />
              </div>
              <div className="text-sm font-semibold text-white mb-1 group-hover:text-[#f5a623] transition-colors">{label}</div>
              <div className="text-xs text-white/35 leading-snug">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
