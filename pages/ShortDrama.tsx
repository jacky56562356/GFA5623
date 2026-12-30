import React, { useState } from 'react';
import { useLocale } from '../LocaleContext';
import { Locale } from '../types';
import SEO from '../components/SEO';
import {
  PlaySquare,
  Award,
  Mail,
  Smartphone,
  Check
} from 'lucide-react';

// Entry deadlines
const DEADLINES = [
  { id: 'early', nameEn: 'Early Bird', desc: 'Ends Sep 15' },
  { id: 'regular', nameEn: 'Regular', desc: 'Ends Oct 30' },
  { id: 'late', nameEn: 'Late', desc: 'Ends Nov 30' }
];

// Submission categories
const SUBMISSION_CATEGORIES = [
  { id: 'sub-en', nameEn: 'English Original', descEn: 'For international markets', isStudent: false },
  { id: 'sub-zh', nameEn: 'Chinese Drama', descEn: 'With English subtitles', isStudent: false },
  { id: 'sub-multi', nameEn: 'Multilingual', descEn: 'Produced in other languages', isStudent: false },
  { id: 'sub-ai', nameEn: 'AI-Assisted', descEn: 'Using AI tech', isStudent: false },
  { id: 'sub-student', nameEn: 'Student Shorts', descEn: 'Original student productions', isStudent: true }
];

// The single, authoritative entry-fee table for this page.
const getSubmissionPrice = (deadlineId: string, isStudent: boolean = false) => {
  const fees: Record<string, { standard: number, student: number }> = {
    early: { standard: 20, student: 10 },
    regular: { standard: 30, student: 15 },
    late: { standard: 40, student: 20 },
  };
  return isStudent ? fees[deadlineId].student : fees[deadlineId].standard;
};

export default function ShortDrama() {
  const { locale } = useLocale();
  const isEn = true;

  const [deadline, setDeadline] = useState('regular');
  const [selectedCategory, setSelectedCategory] = useState('sub-en');
  const [posterName, setPosterName] = useState('');

  const selectedItem = SUBMISSION_CATEGORIES.find(c => c.id === selectedCategory) || SUBMISSION_CATEGORIES[0];
  const selectedFee = getSubmissionPrice(deadline, selectedItem.isStudent);
  const deadlineName = (DEADLINES.find(d => d.id === deadline) || DEADLINES[1]).nameEn;

  const SectionTitle = ({ step, en }: { step?: string, en: string }) => (
    <div className="mb-3 relative mt-8 pt-8 border-t border-[#252525]">
      {step && <div className="text-[10px] text-[#C9A84C] uppercase tracking-[0.2em] font-bold mb-1">STEP {step}</div>}
      <h2 className="text-xl md:text-2xl font-serif font-bold text-white mb-1">{en}</h2>
      <div className="w-8 h-0.5 bg-[#C9A84C]"></div>
    </div>
  );

  return (
    <div className="bg-[#0A0A0A] min-h-screen font-sans text-white pb-32">
      <SEO title="GFA Short Drama Showcase | Global Film Alliance" />

      {/* Hero Section */}
      <section className="relative pt-16 pb-8 lg:pt-24 lg:pb-12 border-b border-[#252525] bg-gradient-to-b from-[#0A0A0A] via-[#1A1208] to-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-50">
           <img fetchPriority="high"  src="/images/ext/Gemini-Generated-Image-vzmo29vzmo29vzmo-1-web.jpg" referrerPolicy="no-referrer" className="w-full h-full object-cover mix-blend-screen" alt="Hero background"  width="1200" height="800"   />
           <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]"></div>
        </div>

        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9A84C]/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container-gfa relative z-10 px-6 max-w-5xl mx-auto flex flex-col items-center text-center">
          <div className="inline-block border border-[#C9A84C] px-5 py-2 rounded-sm mb-6 bg-[#0A0A0A]/50 backdrop-blur-md">
            <div className="text-[10px] text-[#C9A84C] tracking-[0.3em] font-bold uppercase pl-[0.3em]">GLOBAL FILM ALLIANCE · GOLDEN FEATHER AWARDS 2026</div>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-[72px] font-bold font-serif text-white mb-6 leading-tight drop-shadow-2xl flex flex-col items-center">
            <span className="text-[#C9A84C] block">SHORT DRAMA</span>
            <span className="block">SHOWCASE</span>
          </h1>
          <p className="text-xs md:text-sm tracking-[0.4em] text-[#C9A84C] uppercase font-bold mb-6 pl-[0.4em]">Where Stories Meet Platforms</p>
          <p className="text-base md:text-lg text-[#CCCCCC] font-light max-w-4xl mx-auto mb-12 leading-relaxed">
            {"The Short Drama Showcase is a special featured category of the Golden Feather Awards, running synchronously with the main ceremony. It's a dedicated platform designed for production companies, creators, and distribution platforms to showcase their work, discover new talent, and forge strategic partnerships. From Hollywood to Asia—we bridge high-quality short drama content with global distribution."}
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-0 border border-[#C9A84C]/30 bg-[#1A1A1A]/80 backdrop-blur-md p-6 rounded-lg max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-50"></div>

             <div className="flex-1 min-w-[120px]">
                <div className="font-serif text-3xl md:text-5xl font-bold text-[#C9A84C] mb-2 drop-shadow-md">300+</div>
                <div className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest leading-tight">{"Global Submissions"}</div>
             </div>
             <div className="hidden md:block w-px h-16 bg-[#C9A84C]/30"></div>
             <div className="flex-1 min-w-[120px]">
                <div className="font-serif text-3xl md:text-5xl font-bold text-[#C9A84C] mb-2 drop-shadow-md">5+</div>
                <div className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest leading-tight">{"Partner Platforms"}</div>
             </div>
             <div className="hidden md:block w-px h-16 bg-[#C9A84C]/30"></div>
             <div className="flex-1 min-w-[120px]">
                <div className="font-serif text-3xl md:text-5xl font-bold text-[#C9A84C] mb-2 drop-shadow-md">3</div>
                <div className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest leading-tight">{"Asian Markets"}</div>
             </div>
          </div>
        </div>
      </section>

      {/* Intro Sections */}
      <section className="py-12 bg-[#0F0F0F] border-b border-[#252525]">
         <div className="container-gfa max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-12">
               <div className="space-y-4">
                  <div className="inline-block bg-[#1A1A1A] border border-[#333] text-[#C9A84C] px-4 py-1.5 rounded-sm text-[10px] font-bold uppercase tracking-widest">
                     {"For Platforms"}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold font-serif text-white leading-tight">
                     {"Empower Your Content Pipeline"}
                  </h2>
                  <p className="text-gray-400 font-light leading-relaxed">
                     {"As an official partner platform of the GFA Short Drama Showcase, you gain unprecedented access to premium content and creators:"}
                  </p>

                  <ul className="space-y-4">
                    {[
                      { en: "First-look Access & Priority Distribution Rights: Exclusive early contact for distribution of nominated and winning short dramas." },
                      { en: "Complete Content Database: Get all screening links, team information, and synopsis for all submissions." },
                      { en: "Official Judging Seat: Your representative joins the showcase jury to evaluate premium content first." },
                      { en: "Hollywood Onsite Booth: Dedicated physical booth at the awards to connect directly with creators and investors." },
                      { en: "Production Team Pitch: Dedicated sessions to scout for cooperative production companies and creators." },
                      { en: "Asian Distribution Pipeline: Access our distribution network covering Mainland China, Hong Kong, and Taiwan." },
                      { en: "Hollywood Brand Endorsement: Official joint branding across the website, media, and ceremony." }
                    ].map((item, idx) => (
                       <li key={idx} className="flex items-start gap-3">
                          <div className="w-5 h-5 flex items-center justify-center bg-[#C9A84C]/20 border border-[#C9A84C]/50 rounded text-xs mt-0.5 shrink-0 select-none">✓</div>
                          <span className="text-gray-200 text-sm font-light leading-relaxed">{item.en}</span>
                       </li>
                    ))}
                  </ul>
               </div>
               <div className="relative">
                  <div className="absolute inset-0 bg-[#C9A84C]/10 rounded-[20px] transform translate-x-3 translate-y-3 md:translate-x-6 md:translate-y-6"></div>
                  <img loading="lazy" src="/images/ext/Gemini-Generated-Image-nztl68nztl68nztl-web.jpg" referrerPolicy="no-referrer" alt="Partnership" className="relative rounded-[20px] shadow-2xl w-full h-[350px] md:h-[450px] object-cover border border-[#333] z-10" width="1200" height="800"  />
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               {/* Categories */}
               <div>
                  <h3 className="text-xl md:text-2xl font-bold font-serif text-white mb-6 flex items-center gap-3">
                     <PlaySquare className="w-5 h-5 text-[#C9A84C]" />
                     {"Submission Categories"}
                  </h3>
                  <div className="space-y-3">
                     {[
                       { icon: "🇺🇸", titleEn: "English Original", descEn: "English production for international markets." },
                       { icon: "🇨🇳", titleEn: "Chinese Drama", descEn: "Mandarin production with English subtitles." },
                       { icon: "🌐", titleEn: "Multilingual", descEn: "Produced in other languages." },
                       { icon: "🤖", titleEn: "AI-Assisted", descEn: "Innovative content using AI tech." },
                       { icon: "🎓", titleEn: "Student Shorts", descEn: "Original student productions." },
                     ].map((item, idx) => (
                        <div key={idx} className="bg-[#1A1A1A] border border-[#252525] p-5 rounded-xl flex items-start gap-4">
                           <div className="text-2xl grayscale">{item.icon}</div>
                           <div>
                              <h4 className="font-bold text-sm text-white mb-1">{item.titleEn}</h4>
                              <p className="text-gray-500 text-xs font-light">{item.descEn}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               {/* Awards */}
               <div>
                  <h3 className="text-xl md:text-2xl font-bold font-serif text-white mb-6 flex items-center gap-3">
                     <Award className="w-5 h-5 text-[#C9A84C]" />
                     {"Awards & Honors"}
                  </h3>
                  <div className="space-y-3">
                     {[
                       { titleEn: "Best Short Drama Production", descEn: "Recognizes overall production quality, visuals, and tech." },
                       { titleEn: "Best Short Drama Story", descEn: "Recognizes narrative creativity and originality." },
                       { titleEn: "Best Short Drama Actor / Actress", descEn: "Best performances in the shorts category." },
                       { titleEn: "Platform Favorite Award", descEn: "Voted by partner platform representatives." },
                       { titleEn: "Audience Choice Award", descEn: "Voted by audience; 100% of proceeds go to creators." },
                     ].map((item, idx) => (
                        <div key={idx} className="bg-gradient-to-r from-[#1A1A1A] to-transparent p-5 rounded-xl border-l-2 border-[#C9A84C]">
                           <h4 className="font-bold text-sm text-[#E8C97A] mb-1">{item.titleEn}</h4>
                           <p className="text-gray-400 text-xs font-light">{item.descEn}</p>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Entry Form */}
      <form
        action="https://api.web3forms.com/submit"
        method="POST"
        className="container-gfa max-w-5xl mx-auto px-6 py-6" id="registration-form">

         <input type="hidden" name="access_key" value="a7e6e67d-0acc-4b30-a2d1-eeff36c88c29" />
         <input type="hidden" name="subject" value="Short Drama Showcase — New Entry Submission" />
         <input type="hidden" name="redirect" value="https://gfaalliance.org/contact-thank-you" />

         <div className="mb-4 mt-4 text-center">
            <h2 className="text-2xl md:text-3xl font-serif text-[#C9A84C] font-bold mb-2">{'Submit Your Entry'}</h2>
            <p className="text-sm text-gray-400 font-light">{'Complete the entry form below. Our team will review your submission and contact you with the entry-fee invoice and payment instructions — no payment is taken on this page.'}</p>
         </div>

         {/* Applicant & Film Information */}
         <section id="registration-details" className="mt-8 mb-12">
            <SectionTitle en="Applicant & Film Information" />
            <div className="bg-[#111] border border-[#252525] rounded-xl p-6 md:p-8 shadow-inner space-y-6">
              <div className="space-y-4">
                <h4 className="text-[#C9A84C] uppercase tracking-widest text-sm font-bold border-b border-[#333] pb-2">{'Film Information'}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div>
                     <label className="block text-[11px] text-gray-400 uppercase tracking-widest mb-1">{'Film Title (En) (If applicable)'}</label>
                     <input type="text" name="Film Title (En)" className="w-full bg-[#1A1A1A] border border-[#333] rounded p-2 text-white focus:border-[#C9A84C] outline-none" />
                   </div>
                   <div>
                     <label className="block text-[11px] text-gray-400 uppercase tracking-widest mb-1">{'Film Title (Zh)'}</label>
                     <input type="text" name="Film Title (Zh)" className="w-full bg-[#1A1A1A] border border-[#333] rounded p-2 text-white focus:border-[#C9A84C] outline-none" />
                   </div>
                   <div>
                     <label className="block text-[11px] text-gray-400 uppercase tracking-widest mb-1">{'Director Name'}</label>
                     <input type="text" name="Director Name" className="w-full bg-[#1A1A1A] border border-[#333] rounded p-2 text-white focus:border-[#C9A84C] outline-none" />
                   </div>
                   <div>
                     <label className="block text-[11px] text-gray-400 uppercase tracking-widest mb-1">{'Production Company'}</label>
                     <input type="text" name="Production Company" className="w-full bg-[#1A1A1A] border border-[#333] rounded p-2 text-white focus:border-[#C9A84C] outline-none" />
                   </div>
                   <div>
                     <label className="block text-[11px] text-gray-400 uppercase tracking-widest mb-1">{'Duration (minutes)'}</label>
                     <input type="number" name="Duration (minutes)" min="0" className="w-full bg-[#1A1A1A] border border-[#333] rounded p-2 text-white focus:border-[#C9A84C] outline-none" />
                   </div>
                   <div>
                     <label className="block text-[11px] text-gray-400 uppercase tracking-widest mb-1">{'Production Year'}</label>
                     <input type="number" name="Production Year" min="1900" max="2099" className="w-full bg-[#1A1A1A] border border-[#333] rounded p-2 text-white focus:border-[#C9A84C] outline-none" />
                   </div>
                   <div className="md:col-span-2">
                     <label className="block text-[11px] text-gray-400 uppercase tracking-widest mb-1">{'Screener Link / Trailer URL'}</label>
                     <input type="url" name="Screener Link" placeholder="https://" className="w-full bg-[#1A1A1A] border border-[#333] rounded p-2 text-white focus:border-[#C9A84C] outline-none" />
                   </div>
                   <div className="md:col-span-2">
                     <label className="block text-[11px] text-gray-400 uppercase tracking-widest mb-1">{'Poster Upload (JPG/PNG/PDF, min A2)'}</label>
                     <div className="relative group">
                       <input
                         type="file"
                         name="Poster File"
                         accept="image/png, image/jpeg, application/pdf"
                         onChange={(e) => setPosterName(e.target.files?.[0]?.name || '')}
                         className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                       />
                       <div className="w-full bg-[#1A1A1A] border border-[#333] rounded p-2 text-gray-400 text-sm flex justify-between items-center group-hover:border-[#C9A84C] transition-colors">
                         <span className="truncate pr-4">{posterName || ('No file chosen')}</span>
                         <span className="bg-[#333] text-gray-200 px-3 py-1 rounded text-xs shrink-0 group-hover:bg-[#C9A84C] group-hover:text-black transition-colors">{'Choose File'}</span>
                       </div>
                     </div>
                   </div>
                   <div className="md:col-span-2">
                     <label className="block text-[11px] text-gray-400 uppercase tracking-widest mb-1">{'Synopsis / Film Intro'}</label>
                     <textarea name="Synopsis" rows={4} className="w-full bg-[#1A1A1A] border border-[#333] rounded p-2 text-white focus:border-[#C9A84C] outline-none"></textarea>
                   </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-[#C9A84C] uppercase tracking-widest text-sm font-bold border-b border-[#333] pb-2 pt-4">{'Contact Details'}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div>
                     <label className="block text-[11px] text-gray-400 uppercase tracking-widest mb-1">{'Email Address'} *</label>
                     <input type="email" name="Email" className="w-full bg-[#1A1A1A] border border-[#333] rounded p-2 text-white focus:border-[#C9A84C] outline-none" required />
                   </div>
                   <div>
                     <label className="block text-[11px] text-gray-400 uppercase tracking-widest mb-1">{'Phone Number'} *</label>
                     <input type="tel" name="Phone" className="w-full bg-[#1A1A1A] border border-[#333] rounded p-2 text-white focus:border-[#C9A84C] outline-none" required />
                   </div>
                </div>
              </div>
            </div>
         </section>

         {/* Category & Entry Fee */}
         <section id="step1">
            <SectionTitle step="1" en="Category & Entry Fee" />
            <div className="mb-4 pl-4 border-l-2 border-[#C9A84C] bg-[#1A1A1A] p-3 text-xs text-gray-300 leading-relaxed rounded-r shadow-inner">
               {"Select your submission category and deadline. Entry fees are the same everywhere on this page: Early Bird $20 (Student $10) · Regular $30 (Student $15) · Late $40 (Student $20)."}
            </div>

            {/* Deadline Switcher (display only — sets the fee shown below) */}
            <div className="flex bg-[#1A1A1A] p-1 rounded-md border border-[#252525] mb-4 relative">
               {DEADLINES.map(d => (
                  <button
                     key={d.id}
                     type="button"
                     onClick={() => setDeadline(d.id)}
                     className={`flex-1 py-2 text-center transition-all duration-300 rounded relative z-10 ${deadline === d.id ? 'text-black font-bold' : 'text-gray-400 hover:text-white'}`}
                  >
                     <div className="text-sm uppercase tracking-wider font-bold mb-1">{d.nameEn}</div>
                     <div className={`text-[10px] ${deadline === d.id ? 'text-black/70' : 'text-gray-500'}`}>{d.desc}</div>
                  </button>
               ))}
               <div className="absolute top-1 bottom-1 w-[calc(33.33%-4px)] bg-[#C9A84C] rounded shadow transition-all duration-300 ease-in-out"
                    style={{ transform: `translateX(${deadline === 'early' ? '4px' : deadline === 'regular' ? 'calc(100% + 8px)' : 'calc(200% + 12px)'})` }}></div>
            </div>
            <input type="hidden" name="Deadline" value={deadlineName} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {SUBMISSION_CATEGORIES.map(item => {
                const price = getSubmissionPrice(deadline, item.isStudent);
                const isSelected = selectedCategory === item.id;
                return (
                  <label
                    key={item.id}
                    className={`block bg-[#1A1A1A] border transition-all duration-300 relative overflow-hidden cursor-pointer ${isSelected ? 'border-[#C9A84C] shadow-[0_0_15px_rgba(201,168,76,0.15)]' : 'border-[#252525] hover:border-[#8B6914]'}`}
                  >
                    <input
                      type="radio"
                      name="Submission Category"
                      value={`${item.nameEn} — $${price} (${deadlineName})`}
                      checked={isSelected}
                      onChange={() => setSelectedCategory(item.id)}
                      className="sr-only"
                    />
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${isSelected ? 'bg-[#C9A84C] text-black' : 'border border-[#555]'}`}>
                            {isSelected && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <h4 className={`font-bold text-sm tracking-wide ${isSelected ? 'text-[#C9A84C]' : 'text-white'}`}>{item.nameEn}</h4>
                        </div>
                        <div className="text-right shrink-0">
                           <div className={`font-serif font-bold text-lg ${isSelected ? 'text-[#E8C97A]' : 'text-white'}`}>${price}</div>
                           <div className="text-[10px] text-gray-500">{'entry fee'}</div>
                        </div>
                      </div>
                      <p className="text-[11px] text-gray-400 font-light ml-8 leading-tight">
                        {item.descEn}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="bg-[#111] border border-[#252525] rounded-xl p-5 text-sm text-gray-300 leading-relaxed mb-6">
               {"Your entry fee: "}
               <span className="text-[#C9A84C] font-serif font-bold text-lg">${selectedFee}</span>
               {` — ${selectedItem.nameEn} (${deadlineName}). Entry fees support the Golden Feather Awards program. After you submit this form, our team will review your entry and email you an invoice with payment instructions. No payment is taken on this page.`}
            </div>

            <button
               type="submit"
               className="w-full py-4 font-bold tracking-widest uppercase rounded text-sm bg-[#C9A84C] text-[#0A0A0A] hover:bg-[#E8C97A] shadow-[0_0_20px_rgba(201,168,76,0.3)] transition-all duration-300"
            >
               {'Submit Entry'}
            </button>
            <p className="text-[11px] text-gray-500 font-light mt-3 text-center">
               {"Submitting this form sends your entry details to the GFA office (office@gfafilm.org)."}
            </p>
         </section>

         {/* Sponsorship & Partnerships */}
         <section className="mb-4">
           <SectionTitle en="Sponsorship & Partnerships" />
           <div className="bg-[#1A1A1A] border border-[#252525] rounded-xl p-6 text-sm text-gray-300 leading-relaxed">
             {'GFA welcomes mission-aligned sponsors and partners for the Short Drama Showcase. Sponsorship and exhibition opportunities are arranged individually. For details, please contact us at '}
             <a href="mailto:office@gfafilm.org" className="text-[#C9A84C] underline">office@gfafilm.org</a>
             {'.'}
           </div>
         </section>

         {/* Event Schedule */}
         <section className="mb-4">
           <SectionTitle en="Event Schedule" />
           <div className="bg-[#1A1A1A] border border-[#252525] rounded-xl overflow-hidden shadow-2xl">
             <table className="w-full text-left text-sm text-gray-300">
               <thead className="bg-[#0A0A0A] border-b border-[#333] text-[#C9A84C] font-serif uppercase tracking-widest text-[10px]">
                 <tr>
                   <th className="px-5 py-3 w-1/3">{'Time'}</th>
                   <th className="px-5 py-3">{'Segment'}</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-[#252525] text-xs">
                 {[
                   { time: '2:00 PM', segmentEn: 'Short Drama Screening Begins' },
                   { time: '4:00 PM', segmentEn: 'Production Team Showcase' },
                   { time: '5:30 PM', segmentEn: 'Open Networking' },
                   { time: '7:00 PM', segmentEn: 'Opening & Red Carpet' },
                   { time: '9:00 PM', segmentEn: 'Short Drama Awards Ceremony' },
                   { time: '9:30 PM', segmentEn: 'Awards Reception & Deep Networking' },
                 ].map((item, idx) => (
                   <tr key={idx} className="hover:bg-[#111] transition-colors">
                     <td className="px-5 py-3 font-mono font-bold text-white">{item.time}</td>
                     <td className="px-5 py-3">{item.segmentEn}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
         </section>

      </form>

      {/* Contact Footer */}
      <section className="border-t border-[#252525] py-16 bg-[#0A0A0A]">
         <div className="container-gfa max-w-4xl mx-auto px-6 text-center">
            <h3 className="text-[#E8C97A] font-serif text-2xl font-bold mb-4">{'Need Assistance?'}</h3>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed font-light md:w-2/3 mx-auto">
              {'Our team is here to help you navigate the Short Drama Showcase and find the best fit for your platform or production.'}
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
               <a href="mailto:office@gfafilm.org" className="flex items-center gap-2 text-white hover:text-[#C9A84C] font-mono tracking-wider transition-colors border-b border-transparent hover:border-[#C9A84C] pb-1">
                 <Mail className="w-4 h-4" /> office@gfafilm.org </a>
               <span className="hidden sm:inline text-gray-600">|</span>
               <a href="tel:626-677-8017" className="flex items-center gap-2 text-white hover:text-[#C9A84C] font-mono tracking-wider transition-colors border-b border-transparent hover:border-[#C9A84C] pb-1">
                 <Smartphone className="w-4 h-4" /> 626-677-8017
               </a>
            </div>
         </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        /* Smooth scrolling */
        html { scroll-behavior: smooth; }
      `}} />
    </div>
  );
}
