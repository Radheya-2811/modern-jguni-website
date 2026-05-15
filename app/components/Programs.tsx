'use client';
import { useState } from 'react';
import { ArrowRight, Clock, GraduationCap } from 'lucide-react';

const categories = ['All', 'Undergraduate', 'Postgraduate', 'Doctoral', 'Certificate'];

const programs = [
  { cat: 'Undergraduate', code: 'BBA', title: 'Business Administration', dur: '3–4 yrs', accent: '#3b82f6', tags: ['Management', 'Finance', 'Marketing'] },
  { cat: 'Undergraduate', code: 'BCA', title: 'Computer Applications', dur: '3–4 yrs', accent: '#8b5cf6', tags: ['Programming', 'Networks', 'DB'] },
  { cat: 'Undergraduate', code: 'B.Com', title: 'Commerce (Hons / ACCA)', dur: '3–4 yrs', accent: '#f5a623', tags: ['Accounting', 'Tax', 'ACCA'] },
  { cat: 'Undergraduate', code: 'B.Tech', title: 'CSE / AI / ML / IoT', dur: '4 yrs', accent: '#10b981', tags: ['AI/ML', 'Big Data', 'DevOps'] },
  { cat: 'Undergraduate', code: 'iMBA', title: 'Integrated MBA', dur: '5 yrs', accent: '#ef4444', tags: ['Leadership', 'Strategy', 'Global'] },
  { cat: 'Undergraduate', code: 'LL.B', title: 'Bachelor of Laws', dur: '3 yrs', accent: '#ec4899', tags: ['Civil Law', 'Corporate', 'IPR'] },
  { cat: 'Postgraduate', code: 'MBA', title: 'Master of Business Administration', dur: '2 yrs', accent: '#3b82f6', tags: ['Executive', 'Global', 'Finance'] },
  { cat: 'Postgraduate', code: 'MCA', title: 'Master of Computer Applications', dur: '2 yrs', accent: '#8b5cf6', tags: ['Full Stack', 'AI', 'Cloud'] },
  { cat: 'Postgraduate', code: 'M.Com', title: 'Master of Commerce (Hons)', dur: '2 yrs', accent: '#f5a623', tags: ['Research', 'Finance', 'Tax'] },
  { cat: 'Postgraduate', code: 'M.Sc', title: 'Cyber Security & Forensics', dur: '2 yrs', accent: '#10b981', tags: ['Forensics', 'Security', 'Digital'] },
  { cat: 'Doctoral', code: 'Ph.D', title: 'Commerce & Management', dur: 'Flexible', accent: '#f5a623', tags: ['Research', 'Thesis', 'Commerce'] },
  { cat: 'Doctoral', code: 'Ph.D', title: 'Computing & Technology', dur: 'Flexible', accent: '#8b5cf6', tags: ['Research', 'Innovation', 'CS'] },
  { cat: 'Certificate', code: 'AI/ML', title: 'Data Science & AI/ML', dur: '3–6 mo', accent: '#10b981', tags: ['Python', 'Deep Learning', 'NLP'] },
  { cat: 'Certificate', code: 'Cyber', title: 'Cyber Security', dur: '3–6 mo', accent: '#ef4444', tags: ['Ethical Hacking', 'SOC', 'Pen Test'] },
  { cat: 'Certificate', code: 'Web3', title: 'Blockchain & Metaverse', dur: '3–6 mo', accent: '#ec4899', tags: ['DeFi', 'NFTs', 'Solidity'] },
  { cat: 'Certificate', code: 'Mktg', title: 'Digital Marketing', dur: '3 mo', accent: '#f5a623', tags: ['SEO', 'Social Media', 'Analytics'] },
];

export default function Programs() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? programs : programs.filter(p => p.cat === active);

  return (
    <section id="programs" className="py-28 relative">
      {/* section glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1a56db]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-[#1a56db]/10 border border-[#1a56db]/20 text-[#1a56db] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-4">
            Academic Programmes
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            Find Your <span className="text-[#f5a623]">Path</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            50+ cutting-edge programmes across business, technology, science, and law — designed for the careers of tomorrow.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                active === cat
                  ? 'bg-[#1a56db] text-white shadow-lg shadow-blue-500/25'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((prog, i) => (
            <div
              key={`${prog.code}-${i}`}
              className="card-hover group bg-[#0f2040]/60 backdrop-blur-sm border border-white/8 rounded-2xl p-6 cursor-pointer"
            >
              {/* accent bar */}
              <div className="w-8 h-1 rounded-full mb-4" style={{ background: prog.accent }} />

              <div className="text-xs font-bold mb-1" style={{ color: prog.accent }}>{prog.code}</div>
              <h3 className="font-display text-base font-semibold text-white mb-3 leading-snug group-hover:text-[#f5a623] transition-colors">
                {prog.title}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-white/40 mb-4">
                <Clock className="w-3 h-3" />
                <span>{prog.dur}</span>
                <span className="mx-1">·</span>
                <GraduationCap className="w-3 h-3" />
                <span>{prog.cat}</span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {prog.tags.map(tag => (
                  <span key={tag} className="text-xs bg-white/5 border border-white/10 text-white/50 px-2.5 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: prog.accent }}>
                Learn more <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://jguni.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/20 hover:border-[#1a56db] text-white/70 hover:text-white text-sm font-medium px-8 py-3.5 rounded-full transition-all duration-200"
          >
            View all programmes at jguni.in <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
