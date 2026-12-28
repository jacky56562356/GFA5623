import React from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '../LocaleContext.tsx';
import { Locale } from '../types.ts';

const Footer: React.FC = () => {
  const { locale } = useLocale();
  const isEn = true;

  return (
    <footer className="bg-gfa-inkBlack text-white pt-4 pb-4 px-6 border-t-[6px] border-t-[#C9A84C] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{backgroundImage: "radial-gradient(circle at 50% 0%, #ffffff 0%, transparent 70%)"}}></div>
      <div className="container-gfa grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-3 relative z-10">
        
        {/* Brand & Mission */}
        <div className="space-y-3 lg:border-r lg:border-white/10 lg:pr-8">
          <div className="flex items-center gap-4">
            <img loading="lazy" src="/images/gfa-logo-web.png" alt="Global Film Alliance Logo" className="h-20 w-auto object-contain" />
            <div className="flex flex-col">
              <span className="text-3xl font-bold tracking-tighter font-serif leading-none"> GFA </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C] font-bold mt-1"> Global Film Alliance </span>
            </div>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed font-light">
            {"Opening Doors for Filmmakers."}
          </p>
          <div className="flex gap-4">
            {/* Social Icons */}
            <a href="https://www.facebook.com/hollywoodxr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#C9A84C] hover:border-[#C9A84C] hover:text-white transition-all cursor-pointer font-bold text-xs" aria-label="Facebook">Fb<span className="sr-only"> Facebook </span></a>
            <a href="https://www.instagram.com/jackyliugfa" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#C9A84C] hover:border-[#C9A84C] hover:text-white transition-all cursor-pointer font-bold text-xs" aria-label="Instagram - GFA">Ig<span className="sr-only"> Instagram - @jackyliugfa </span></a>
            <a href="https://www.instagram.com/goldenlionfilm" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#C9A84C] hover:border-[#C9A84C] hover:text-white transition-all cursor-pointer font-bold text-xs" aria-label="Instagram - Golden Lion Film">Ig<span className="sr-only"> Instagram - @goldenlionfilm </span></a>
          </div>
        </div>

        {/* Footer Links replaced by Top Bar */}
        <div>
          <h3 className="text-[12px] font-bold uppercase tracking-widest text-[#C9A84C] mb-4 flex items-center gap-3">
            <span className="w-1 h-1 bg-[#C9A84C] rounded-full"></span> {"Platform"}
          </h3>
          <div className="space-y-4 text-sm text-gray-300 font-light">
            <Link to="/about" className="block hover:text-white transition-colors hover:translate-x-1 duration-300">{'About Us'}</Link>
            <Link to="/youth-programs" className="block hover:text-white transition-colors hover:translate-x-1 duration-300">{'Programs & Initiatives'}</Link>
            <Link to="/youth-programs" className="block hover:text-white transition-colors hover:translate-x-1 duration-300">{'Youth Programs'}</Link>
            <Link to="/filmmaker-support" className="block hover:text-white transition-colors hover:translate-x-1 duration-300">{'Filmmaker Support'}</Link>
            <Link to="/golden-feather-awards" className="block hover:text-white transition-colors hover:translate-x-1 duration-300">{'Golden Feather Awards'}</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-[12px] font-bold uppercase tracking-widest text-[#C9A84C] mb-4 flex items-center gap-3">
            <span className="w-1 h-1 bg-[#C9A84C] rounded-full"></span> {"Contact"}
          </h3>
          <div className="space-y-4 text-sm text-gray-300 font-light">
            <p className="flex flex-col gap-1">
              <span className="text-gfa-gold text-xs font-bold uppercase tracking-wider"> Email </span>
              <a href="mailto:office@gfafilm.org" className="hover:text-white transition-colors"> office@gfafilm.org </a>
            </p>
            <p className="flex flex-col gap-1">
              <span className="text-gfa-gold text-xs font-bold uppercase tracking-wider"> Phone </span>
              <a href="tel:6266778017" className="hover:text-white transition-colors">626-677-8017</a>
            </p>
            <p className="flex flex-col gap-1">
              <span className="text-gfa-gold text-xs font-bold uppercase tracking-wider"> Address </span>
              <span>17800 Castleton St, Suite 173<br/>City of Industry, CA 91748</span>
            </p>
          </div>
        </div>

        {/* Legal & Nonprofit Status */}
        <div className="bg-white/5 p-8 border border-white/10 rounded-3xl text-sm text-gray-300 font-light backdrop-blur-sm flex flex-col justify-center">
           <img src="/images/gfa-logo-web.png" alt="GFA 501c3 Nonprofit" className="h-12 w-auto object-contain object-left mb-3 opacity-60" loading="lazy" />
           <p className="mb-4 text-white/90 font-medium"> Global Film Alliance, Inc. </p>
           <p className="mb-2"> A registered 501(c)(3) nonprofit organization in California. </p>
           <p className="font-mono text-xs bg-black/30 p-2 rounded text-center mb-0 mt-4 border border-white/5">EIN: 33-4817276</p>
        </div>
      </div>

      <div className="container-gfa pt-4 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50 font-light font-sans">
        <div className="text-center md:text-left space-y-1">
          <p>&copy; {new Date().getFullYear()} Global Film Alliance, Inc. All rights reserved.</p>
          <p className="text-[10px] text-white/30 max-w-xl">
            {isEn 
              ? "All our instructors and staff members have passed background checks and sex offender screenings to ensure a safe learning environment."
              : "我们所有的导师和员工均已通过背景调查和性犯罪者筛查，以确保安全的学习环境。"}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 items-center">
          <Link to="/youth-protection" className="hover:text-[#C9A84C] font-bold text-gray-300 transition-colors uppercase tracking-widest">{'Youth Protection'}</Link>
          <Link to="/policy/privacy" className="hover:text-white transition-colors">{'Privacy Policy'}</Link>
          <Link to="/policy/terms" className="hover:text-white transition-colors">{'Terms of Service'}</Link>
          <Link to="/policy/consent" className="hover:text-white transition-colors">{'Cookie Policy'}</Link>
          <span className="text-gray-400">|</span>
          <Link to="/admin" className="hover:text-[#C9A84C] transition-colors">{'Admin'}</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
