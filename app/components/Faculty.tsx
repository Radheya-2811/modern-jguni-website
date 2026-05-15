'use client';

const leaders = [
  {
    initials: 'MC',
    name: 'M.P Chandran',
    role: 'President, JG University',
    color: '#1a56db',
    bio: '30+ years of leadership in public and private sectors across India and abroad. Chairperson, Education Task Force, Gujarat Chamber of Commerce & Industry.',
    highlights: ['ASIA Charitable Trust Chairman', 'Governs 3 schools & 17 colleges', 'Education Task Force, GCCI'],
  },
  {
    initials: 'AD',
    name: 'Dr. CA Achyut Dani',
    role: 'Director-General & Provost',
    color: '#f5a623',
    bio: '21+ years in academics and industry. Doctorate in management & commerce, multiple national awards for contribution to education.',
    highlights: ['Bharat Jyoti Award (National)', 'Gem of CA Profession – ICAI', 'CIAC Global Commission Board'],
  },
];

const faculty = [
  { name: 'Dr. Namika Patel', school: 'School of Management', initials: 'NP', color: '#3b82f6' },
  { name: 'Dr. Hitesh Harwani', school: 'School of Management', initials: 'HH', color: '#8b5cf6' },
  { name: 'CA Harshil Trivedi', school: 'School of Commerce', initials: 'HT', color: '#10b981' },
  { name: 'Dr. Megha Bhatt', school: 'School of Commerce', initials: 'MB', color: '#ec4899' },
  { name: 'Dr. S Pushpalatha', school: 'School of Computing', initials: 'SP', color: '#ef4444' },
  { name: 'Dr. Mona Shah', school: 'School of Computing', initials: 'MS', color: '#f5a623' },
  { name: 'Dr. Pratik Darji', school: 'School of Management', initials: 'PD', color: '#1a56db' },
  { name: 'Dr. Vaibhav Shah', school: 'Registrar (I/c)', initials: 'VS', color: '#14b8a6' },
];

export default function Faculty() {
  return (
    <section id="faculty" className="py-28 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-[#1a56db]/10 border border-[#1a56db]/20 text-[#1a56db] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-4">
            Leadership & Faculty
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            Guided by <span className="text-[#f5a623]">Visionaries</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            World-class educators, industry veterans, and research experts dedicated to your success.
          </p>
        </div>

        {/* Leaders */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {leaders.map(leader => (
            <div key={leader.name} className="card-hover bg-[#0f2040]/60 border border-white/8 rounded-3xl p-8 backdrop-blur-sm">
              <div className="flex items-start gap-5 mb-6">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-display font-bold shrink-0"
                  style={{ background: `${leader.color}20`, color: leader.color }}
                >
                  {leader.initials}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white mb-1">{leader.name}</h3>
                  <div className="text-sm font-medium" style={{ color: leader.color }}>{leader.role}</div>
                </div>
              </div>

              <p className="text-white/50 text-sm leading-relaxed mb-5">{leader.bio}</p>

              <div className="space-y-2">
                {leader.highlights.map(h => (
                  <div key={h} className="flex items-center gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: leader.color }} />
                    <span className="text-xs text-white/60">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Faculty grid */}
        <div>
          <h3 className="font-display text-2xl font-bold text-white mb-6 text-center">Our Faculty Members</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {faculty.map(f => (
              <div key={f.name} className="card-hover group bg-[#0f2040]/40 border border-white/6 rounded-2xl p-5 text-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-3"
                  style={{ background: `${f.color}20`, color: f.color }}
                >
                  {f.initials}
                </div>
                <div className="text-sm font-medium text-white group-hover:text-[#f5a623] transition-colors leading-snug">{f.name}</div>
                <div className="text-xs text-white/40 mt-1">{f.school}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-white/30 text-sm mt-4">+ 40 more faculty members across all schools</p>
        </div>
      </div>
    </section>
  );
}
