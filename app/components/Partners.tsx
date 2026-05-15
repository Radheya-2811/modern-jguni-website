'use client';

const partners = ['IBM', 'ISRO', 'SAC', 'Yudiz Solutions', 'Asian-African CCOI', 'Virtual Height IT', 'Coding Pro', 'Dev Solutions', 'Aventure IT', 'Samy Infotech'];

export default function Partners() {
  return (
    <section className="py-16 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-white/30 text-sm uppercase tracking-widest font-medium">Trusted industry partners & collaborators</p>
      </div>
      {/* Infinite scroll */}
      <div className="relative overflow-hidden">
        <div className="flex gap-6 animate-[scroll_20s_linear_infinite] w-max">
          {[...partners, ...partners].map((p, i) => (
            <div key={i} className="shrink-0 bg-[#0f2040] border border-white/8 rounded-xl px-6 py-3 text-sm font-semibold text-white/50 hover:text-white hover:border-white/20 transition-colors cursor-default">
              {p}
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
