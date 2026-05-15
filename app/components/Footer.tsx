'use client';
import { GraduationCap, ExternalLink } from 'lucide-react';

const footerLinks = {
  Programmes: ['MBA', 'BBA', 'B.Tech (AI/ML)', 'BCA', 'B.Com', 'LL.B', 'Ph.D', 'Certificates'],
  University: ['About Us', 'Leadership', 'Faculty', 'Campus', 'Research', 'Accreditations'],
  Resources: ['Admissions', 'Scholarships', 'Student Portal', 'Alumni Network', 'Industry Partners', 'Events'],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/8 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#1a56db] flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-semibold text-white">
                JG <span className="text-[#f5a623]">University</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-5 max-w-xs">
              A UGC-approved, tech-driven university offering future-ready programmes since 1965. Shaping leaders for a better tomorrow.
            </p>
            <div className="flex flex-wrap gap-2">
              {['UGC Approved', 'NEP 2020', 'NAAC'].map(badge => (
                <span key={badge} className="text-xs bg-[#1a56db]/10 border border-[#1a56db]/20 text-[#1a56db] px-3 py-1 rounded-full">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-sm font-semibold text-white mb-4">{group}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="https://jguni.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/40 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © 2026 JG University, Ahmedabad, Gujarat, India. All rights reserved.
          </p>
          <a
            href="https://jguni.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-white/30 hover:text-white/60 transition-colors"
          >
            jguni.in <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
