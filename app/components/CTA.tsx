'use client';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a56db]/8 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#1a56db]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — CTA */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#f5a623]/10 border border-[#f5a623]/20 text-[#f5a623] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#f5a623] rounded-full animate-pulse" />
              Admissions Open 2026–27
            </div>

            <h2 className="font-display text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Begin your journey<br />
              <span className="text-[#f5a623]">at JG University</span>
            </h2>

            <p className="text-white/50 leading-relaxed mb-8 max-w-md">
              Applications for the 2026–27 academic year are now open. Take the first step toward a future-ready career with India&apos;s most innovative university.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="https://jguni.in/admission-open.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#f5a623] hover:bg-[#fbbf24] text-[#0a1628] font-bold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/25"
              >
                Apply Now <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://jguni.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white/70 hover:text-white font-medium px-8 py-4 rounded-full transition-all duration-200"
              >
                Visit Website
              </a>
            </div>

            {/* Contact info */}
            <div className="space-y-3">
              {[
                { icon: MapPin, text: 'Ahmedabad, Gujarat, India' },
                { icon: Phone, text: '+91 (079) XXXX-XXXX' },
                { icon: Mail, text: 'admissions@jguni.in' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-white/50">
                  <Icon className="w-4 h-4 text-[#1a56db]" />
                  <span className="text-sm">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Quick enquiry form */}
          <div className="bg-[#0f2040]/70 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
            <h3 className="font-display text-2xl font-bold text-white mb-2">Quick Enquiry</h3>
            <p className="text-white/40 text-sm mb-6">Fill in your details and we&apos;ll get in touch within 24 hours.</p>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-white/40 mb-1.5 block">First name</label>
                  <input
                    type="text"
                    placeholder="Rahul"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#1a56db] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/40 mb-1.5 block">Last name</label>
                  <input
                    type="text"
                    placeholder="Shah"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#1a56db] transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/40 mb-1.5 block">Email address</label>
                <input
                  type="email"
                  placeholder="rahul@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#1a56db] transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-white/40 mb-1.5 block">Phone number</label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#1a56db] transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-white/40 mb-1.5 block">Programme interest</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/60 focus:outline-none focus:border-[#1a56db] transition-colors">
                  <option value="" className="bg-[#0f2040]">Select a programme</option>
                  <option className="bg-[#0f2040]">MBA</option>
                  <option className="bg-[#0f2040]">BBA</option>
                  <option className="bg-[#0f2040]">B.Tech (AI/ML)</option>
                  <option className="bg-[#0f2040]">BCA</option>
                  <option className="bg-[#0f2040]">B.Com</option>
                  <option className="bg-[#0f2040]">MCA</option>
                  <option className="bg-[#0f2040]">Other</option>
                </select>
              </div>
              <button className="w-full bg-[#1a56db] hover:bg-[#1e65f0] text-white font-semibold py-4 rounded-xl transition-all duration-200 hover:scale-[1.02] mt-2">
                Send Enquiry →
              </button>
            </div>
            <p className="text-xs text-white/20 text-center mt-4">We respect your privacy. No spam, ever.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
