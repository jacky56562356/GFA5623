import React from 'react';
import { useLocale } from '../LocaleContext.tsx';
import { Locale } from '../types.ts';
import SEO from '../components/SEO.tsx';
import { Users, Presentation, Briefcase, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const GetInvolved: React.FC = () => {
  const { locale } = useLocale();
  const isEn = true;

  return (
    <div className="font-sans pb-3">
      <SEO title="Get Involved | Global Film Alliance" />

      {/* Hero */}
      <section className="bg-gfa-inkBlack text-white pt-4 pb-3 border-b border-white/10">
        <div className="container-gfa max-w-4xl mx-auto px-4 text-center">
           <h1 className="text-4xl md:text-6xl font-bold font-serif mb-3 leading-tight">
             {"Join the"}<br/>
             <span className="text-[#C9A84C]">{"Movement."}</span>
           </h1>
           <p className="text-xl md:text-2xl font-light text-white/80 max-w-2xl mx-auto italic font-serif">
             {"It takes a village to raise a filmmaker. Lend your time, your expertise, or your passion."}
           </p>
        </div>
      </section>

      {/* Options */}
      <section className="py-3 bg-white">
        <div className="container-gfa max-w-6xl mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Volunteer */}
              <div className="bg-[#F5F2EE] rounded-3xl p-10 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                 <Users className="w-10 h-10 text-[#C9A84C] mb-3" />
                 <h3 className="text-2xl font-bold font-serif text-gfa-inkBlack mb-4">{"Volunteer"}</h3>
                 <p className="text-gfa-slate font-light text-sm mb-4 leading-relaxed flex-grow">
                   {"Help out at our summer camps, assist with the Golden Feather Awards, or support our community screenings. Perfect for college students looking for hours or community lovers."}
                 </p>
                 <Link to="/contact" className="inline-flex text-gfa-inkBlack font-bold uppercase tracking-widest text-xs items-center gap-2 group-hover:text-[#C9A84C] transition-colors">
                   {"Apply to Volunteer"} <ArrowRight className="w-4 h-4"/>
                 </Link>
              </div>

              {/* Mentor */}
              <div className="bg-[#F5F2EE] rounded-3xl p-10 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                 <Presentation className="w-10 h-10 text-[#C9A84C] mb-3" />
                 <h3 className="text-2xl font-bold font-serif text-gfa-inkBlack mb-4">{"Become a Mentor"}</h3>
                 <p className="text-gfa-slate font-light text-sm mb-4 leading-relaxed flex-grow">
                   {"Are you an established Hollywood professional? Give back by taking 1-2 emerging filmmakers under your wing. Review scripts, offer coffee chats, or let them shadow."}
                 </p>
                 <Link to="/become-mentor" className="inline-flex text-gfa-inkBlack font-bold uppercase tracking-widest text-xs items-center gap-2 group-hover:text-[#C9A84C] transition-colors">
                   {"Join Mentorship Matrix"} <ArrowRight className="w-4 h-4"/>
                 </Link>
              </div>

              {/* Careers */}
              <div className="bg-[#F5F2EE] rounded-3xl p-10 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                 <Briefcase className="w-10 h-10 text-[#C9A84C] mb-3" />
                 <h3 className="text-2xl font-bold font-serif text-gfa-inkBlack mb-4">{"Careers & Internships"}</h3>
                 <p className="text-gfa-slate font-light text-sm mb-4 leading-relaxed flex-grow">
                   {"Join the GFA core team. We occasionally hire camp counselors, digital marketers, and program coordinators to keep our nonprofit running smoothly."}
                 </p>
                 <Link to="/contact" className="inline-flex text-gfa-inkBlack font-bold uppercase tracking-widest text-xs items-center gap-2 group-hover:text-[#C9A84C] transition-colors">
                   {"View Openings"} <ArrowRight className="w-4 h-4"/>
                 </Link>
              </div>

           </div>
        </div>
      </section>

      {/* Corporate Partnership */}
      <section className="py-5 md:py-16 bg-[#0D1B2A] text-white">
        <div className="container-gfa max-w-6xl mx-auto px-4">
          <div className="text-center mb-4">
            <h2 className="text-3xl md:text-5xl font-bold font-serif mb-4">
              {"Corporate Partnership"}
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              {"Connect your brand with the next generation of Hollywood talent. Every sponsorship dollar goes directly to GFA's youth film education and filmmaker support programs."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start mb-4">
            <div className="border border-white/10 rounded-3xl p-8 bg-white/5">
              <div className="bg-white/10 text-white font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-3"> Community Partner </div>
              <div className="text-4xl font-serif font-bold text-[#C9A043] mb-4 border-b border-white/10 pb-3">$1,000+</div>
              <ul className="space-y-4 mb-5 text-sm text-gray-300 font-light">
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Website acknowledgment"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Social media shoutout (1x)"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Annual report listing"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Digital certificate"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Priority event invites"}</li>
              </ul>
              <a href="mailto:office@gfafilm.org?subject=Corporate%20Partnership%20—%20Community%20Partner" className="block text-center w-full border border-white hover:bg-white hover:text-[#0D1B2A] py-3 rounded-full font-bold text-sm tracking-wide transition-colors">
                {"Become Community Partner"}
              </a>
            </div>

            <div className="border border-white/20 rounded-3xl p-8 bg-white/10 shadow-2xl">
              <div className="bg-white/20 text-white font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-3"> Silver Partner </div>
              <div className="text-4xl font-serif font-bold text-white mb-4 border-b border-white/20 pb-3">$5,000+</div>
              <ul className="space-y-4 mb-5 text-sm text-gray-200 font-light">
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Logo on website"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Event brand integration"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Golden Feather Awards VIP seats (2)"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Social media shoutouts (3x)"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Annual report listing"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Digital certificate"}</li>
              </ul>
              <a href="mailto:office@gfafilm.org?subject=Corporate%20Partnership%20—%20Silver%20Partner" className="block text-center w-full bg-white hover:bg-gray-200 text-[#0D1B2A] py-3 rounded-full font-bold text-sm tracking-wide transition-colors shadow-lg">
                {"Become Silver Partner"}
              </a>
            </div>

            <div className="border border-[#C9A043]/50 rounded-3xl p-8 bg-[#C9A043]/5">
              <div className="bg-[#C9A043] text-[#0D1B2A] font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-3"> Gold Partner </div>
              <div className="text-4xl font-serif font-bold text-[#C9A043] mb-4 border-b border-[#C9A043]/20 pb-3">$10,000+</div>
              <ul className="space-y-4 mb-5 text-sm text-gray-300 font-light">
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Premium logo placement"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"All events brand integration"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Golden Feather Awards VIP seats (4)"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Grand finale brand exposure"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Dedicated social feature"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Annual report cover acknowledgment"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Joint press release"}</li>
                <li className="flex gap-3"><Check className="w-5 h-5 text-[#C9A043] shrink-0"/> {"Exclusive content collabs"}</li>
              </ul>
              <a href="mailto:office@gfafilm.org?subject=Corporate%20Partnership%20—%20Gold%20Partner" className="block text-center w-full bg-[#C9A043] hover:bg-[#b08e3d] text-[#0D1B2A] py-3 rounded-full font-bold text-sm tracking-wide transition-colors">
                {"Become Gold Partner"}
              </a>
            </div>
          </div>

          <div className="text-center text-gray-400 font-light text-sm bg-white/5 py-4 rounded-xl border border-white/10 max-w-2xl mx-auto">
             {"For custom partnership packages, please contact:"} <br className="md:hidden" />
             <a href="mailto:office@gfafilm.org" className="text-[#C9A043] font-bold mx-2"> office@gfafilm.org </a> |
             <span className="text-white ml-2">626-677-8017</span>
          </div>
        </div>
      </section>

    </div>
  );
};

export default GetInvolved;
