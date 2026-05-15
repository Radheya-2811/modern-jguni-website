'use client';
import { useEffect, useRef } from 'react';
import { ArrowRight, Play, Award, Users, BookOpen } from 'lucide-react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(26,86,219,${p.alpha})`;
        ctx.fill();
      });
      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(26,86,219,${0.08 * (1 - d / 100)})`;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      {/* Canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#1a56db]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-[#f5a623]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#1a56db]/10 border border-[#1a56db]/30 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-[#f5a623] rounded-full animate-pulse" />
              <span className="text-sm text-[#f5a623] font-medium">Admissions Open 2026–27</span>
            </div>

            <h1 className="font-display text-5xl lg:text-7xl font-bold leading-[1.05] mb-6">
              Shape Your
              <span className="block gradient-text">Future Here</span>
            </h1>

            <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-md">
              A UGC-approved, tech-driven university with 60+ years of legacy — offering future-ready programmes in business, technology, law, and science.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#programs"
                className="inline-flex items-center gap-2 bg-[#1a56db] hover:bg-[#1e65f0] text-white font-semibold px-7 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25">
                Explore Programs <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#about"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white/80 hover:text-white font-medium px-7 py-4 rounded-full transition-all duration-200">
                <Play className="w-4 h-4 fill-white" /> Watch Story
              </a>
            </div>

            {/* Stats row */}
            <div className="flex gap-8 mt-14">
              {[
                { icon: Users, num: '10,000+', label: 'Alumni worldwide' },
                { icon: BookOpen, num: '50+', label: 'Programmes' },
                { icon: Award, num: '60+', label: 'Years of legacy' },
              ].map(({ icon: Icon, num, label }) => (
                <div key={label}>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Icon className="w-4 h-4 text-[#f5a623]" />
                    <span className="font-display text-2xl font-bold text-white">{num}</span>
                  </div>
                  <span className="text-xs text-white/40">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — stacked cards */}
          <div className="relative hidden lg:flex justify-center">
            {/* Main card */}
            <div className="relative z-10 bg-[#0f2040]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 glow">
              <div className="text-xs text-white/40 mb-4 font-medium tracking-widest uppercase">Top Programmes 2026</div>
              <div className="space-y-3">
                {[
                  { code: 'MBA', title: 'Master of Business Administration', color: 'bg-blue-500' },
                  { code: 'B.Tech', title: 'Computer Science & AI/ML', color: 'bg-violet-500' },
                  { code: 'BBA', title: 'Bachelor of Business Administration', color: 'bg-amber-500' },
                  { code: 'MCA', title: 'Master of Computer Applications', color: 'bg-emerald-500' },
                  { code: 'LL.B', title: 'Bachelor of Laws', color: 'bg-rose-500' },
                ].map(({ code, title, color }) => (
                  <div key={code} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                    <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center shrink-0`}>
                      <span className="text-white text-xs font-bold">{code.slice(0, 2)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-[#f5a623]">{code}</div>
                      <div className="text-sm text-white/70 truncate">{title}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-colors" />
                  </div>
                ))}
              </div>
              <a href="#programs"
                className="mt-6 w-full block text-center bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium py-3 rounded-xl transition-colors">
                View all 50+ programmes →
              </a>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-6 -right-16 lg:right-0 bg-[#f5a623] text-[#0a1628] font-bold text-sm px-4 py-2 rounded-full shadow-lg">
              UGC Approved ✓
            </div>

            {/* Floating stat */}
            <div className="absolute -bottom-6 -left-6 bg-[#0f2040] border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-xl">
              <div className="text-2xl font-display font-bold text-white">17+</div>
              <div className="text-xs text-white/40">Colleges managed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a1628] to-transparent pointer-events-none" />
    </section>
  );
}
