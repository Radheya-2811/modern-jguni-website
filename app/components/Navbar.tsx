'use client';
import { useState, useEffect } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';

const links = ['About', 'Programs', 'Campus', 'Faculty', 'Testimonials', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'py-3 bg-[#0a1628]/90 backdrop-blur-xl border-b border-white/5' : 'py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-[#1a56db] flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="font-display text-xl font-semibold text-white">
            JG <span className="text-[#f5a623]">University</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="text-sm text-white/60 hover:text-white transition-colors duration-200 font-medium tracking-wide">
              {l}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a href="#contact" className="hidden md:inline-flex items-center gap-2 bg-[#1a56db] hover:bg-[#1a56db]/80 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-200">
          Apply Now →
        </a>

        {/* Mobile toggle */}
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden mt-2 mx-4 rounded-2xl bg-[#0f2040] border border-white/10 p-6">
          <div className="flex flex-col gap-4">
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-white/70 hover:text-white font-medium transition-colors">
                {l}
              </a>
            ))}
            <a href="#contact"
              className="mt-2 bg-[#1a56db] text-white text-center font-medium px-5 py-3 rounded-xl">
              Apply Now →
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
