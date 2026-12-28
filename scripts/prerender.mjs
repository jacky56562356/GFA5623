// Build-time prerender: generates a static HTML file per key route so that
// crawlers and no-JS visitors receive page-specific titles, meta descriptions,
// canonical URLs, and substantive body content for every key URL.
// React (createRoot) replaces the pre-rendered content on load, so the live
// app behaviour is unchanged.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const BASE = 'https://www.gfaalliance.org';

const CONTACT_BLOCK = `<p><strong>Contact:</strong> Global Film Alliance, Inc. · 17800 Castleton St, Suite 173, City of Industry, CA 91748 · Email: office@gfafilm.org · Phone: 626-677-8017</p>`;

const PAGES = [
  {
    route: '/',
    title: 'GFA Global Film Alliance | Professional Industry Support',
    desc: 'Global Film Alliance (GFA) is a U.S. 501(c)(3) nonprofit helping children learn film arts, supporting community youth through filmmaking, and empowering film graduates to find their first professional opportunity. Los Angeles, CA.',
    canonical: BASE + '/',
    h1: 'Global Film Alliance (GFA) - Empowering Youth and Filmmakers',
    body: `<h1>Global Film Alliance (GFA) - Empowering Youth and Filmmakers</h1>
<p><strong>U.S. 501(c)(3) Nonprofit</strong></p>
<p>The Global Film Alliance (GFA) is a U.S. 501(c)(3) nonprofit organization headquartered in California. Our mission is to foster the art of cinema by empowering youth and supporting emerging industry professionals. We believe storytelling through film is a powerful educational tool that can change lives, build confidence, and create thriving communities.</p>
<h2>Our Programs</h2>
<p><strong>Youth Film Camp:</strong> a hands-on learning environment where children and teenagers learn scriptwriting, directing, acting, and editing. <strong>Children Film Production:</strong> young creators bring their stories to life by producing short films with guidance from industry professionals. <strong>Film Graduate Support:</strong> camera gear grants, networking, and producing support for recent graduates. <strong>Golden Feather Awards:</strong> our flagship festival initiative celebrating youth filmmaking and emerging independent cinema from around the world.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/about',
    title: 'About GFA - Global Film Alliance | 501(c)(3) Nonprofit',
    desc: 'Learn about Global Film Alliance (GFA), a U.S. 501(c)(3) nonprofit (EIN: 33-4817276) empowering youth through Hollywood film education. Founded by Jack Liu.',
    canonical: BASE + '/about',
    h1: 'About the Global Film Alliance',
    body: `<h1>About the Global Film Alliance</h1>
<p>The Global Film Alliance (GFA) is a U.S. 501(c)(3) nonprofit organization (EIN: 33-4817276) based in Los Angeles, California, founded by filmmaker Jack Liu. GFA connects the global film industry across production, distribution, and education, and is dedicated to opening the doors of professional cinema to children, teenagers, and emerging filmmakers.</p>
<p>Through youth film camps, children film production, filmmaker support programs, and the Golden Feather Awards, GFA provides education, mentorship, professional equipment access, and real production experience to the next generation of storytellers. Every program is designed so that talent — not family income or industry connections — decides who gets behind the camera.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/youth-programs',
    title: 'Youth Film Summer Camp 2026 Los Angeles | Global Film Alliance',
    desc: '2026 Youth Film Summer Camp for ages 6-17 in Los Angeles. Session 1: June 15-27. Session 2: July 20-August 1. Learn filmmaking, directing, acting, editing.',
    canonical: BASE + '/youth-programs',
    h1: 'Youth Film Programs',
    body: `<h1>Youth Film Programs</h1>
<p>GFA youth programs introduce children and teenagers ages 6-17 to the complete craft of filmmaking in Los Angeles. Students learn scriptwriting, directing, acting, camera work, and editing by making real short films, guided by Hollywood industry mentors in a safe, structured environment.</p>
<p>The 2026 Youth Film Summer Camp runs in two sessions: Session 1, June 15-27, and Session 2, July 20-August 1. Year-round teen classes continue the training during the school year. Student films are screened for families and submitted to festivals, and participants build real production credits.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/youth-programs/summer-camp',
    title: 'Youth Film Summer Camp | Global Film Alliance',
    desc: 'GFA Youth Film Summer Camp in Los Angeles for ages 6-17: hands-on filmmaking, directing, acting, and editing with Hollywood mentors.',
    canonical: BASE + '/youth-programs/summer-camp',
    h1: 'Youth Film Summer Camp',
    body: `<h1>Youth Film Summer Camp</h1>
<p>The GFA Youth Film Summer Camp is a hands-on filmmaking program in Los Angeles for children and teenagers ages 6-17. Campers write, direct, act in, and edit their own short films, working in small crews with guidance from Hollywood industry mentors.</p>
<p>The camp builds creative confidence, teamwork, and communication skills. Finished films are screened for families at the end of each session. No prior experience is required.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/youth-programs/teen-classes',
    title: 'Teen Film Classes | Global Film Alliance',
    desc: 'Year-round teen film classes in Los Angeles with the Global Film Alliance: directing, acting, camera, and editing training for ages 12-17.',
    canonical: BASE + '/youth-programs/teen-classes',
    h1: 'Teen Film Classes',
    body: `<h1>Teen Film Classes</h1>
<p>GFA teen film classes give students ages 12-17 year-round, structured training in directing, acting, camera work, and editing in Los Angeles. Students develop their own projects, build a portfolio of finished short films, and learn professional set practice from working industry mentors.</p>
<p>Classes are suitable for beginners preparing their first film as well as returning students developing festival submissions and college application portfolios.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/youth-classes',
    title: 'Youth Film Classes | Global Film Alliance',
    desc: 'Youth film classes in Los Angeles with the Global Film Alliance for ages 6-17: filmmaking, directing, acting, and editing in a safe, mentored environment.',
    canonical: BASE + '/youth-classes',
    h1: 'Youth Film Classes',
    body: `<h1>Youth Film Classes</h1>
<p>The Global Film Alliance offers youth film classes in Los Angeles for ages 6-17. Students learn the fundamentals of filmmaking — story, directing, acting, camera, and editing — by producing real short films in small crews, guided by vetted industry mentors.</p>
<p>Programs run during the school year and in summer sessions, and every class ends with a family screening of the students' finished work.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/programs',
    title: 'Programs and Initiatives | Global Film Alliance',
    desc: 'GFA programs: youth film camps and classes, children film production, filmmaker support, and the Golden Feather Awards.',
    canonical: BASE + '/youth-programs',
    h1: 'GFA Programs and Initiatives',
    body: `<h1>GFA Programs and Initiatives</h1>
<p>The Global Film Alliance runs four core programs: Youth Film Camp and classes for ages 6-17; Children Film Production, where young creators produce real short films; Film Graduate Support, offering camera grants and career mentorship; and the Golden Feather Awards, our flagship festival celebrating youth and independent cinema.</p>
<p>See our Youth Programs page for schedules and enrollment information.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/filmmaker-support',
    title: 'Filmmaker Support - Free Camera Grants | Global Film Alliance',
    desc: 'GFA provides free camera gear grants, mentorship, and career support for emerging filmmakers taking their first professional steps.',
    canonical: BASE + '/filmmaker-support',
    h1: 'Filmmaker Support',
    body: `<h1>Filmmaker Support</h1>
<p>Transitioning from film school to the professional industry is daunting. The Global Film Alliance supports emerging filmmakers and recent graduates with free camera gear grants, one-to-one mentorship from established professionals, networking opportunities, and producing support for debut shorts and features.</p>
<p>Our goal is simple: a talented filmmaker should never have to give up because they cannot afford the gear or the guidance to take the first step.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/golden-feather-awards',
    title: 'Golden Feather Awards - Hollywood Film Festival | GFA',
    desc: 'Submit your film to the GFA Golden Feather Awards, a Hollywood celebration of youth and independent cinema. Student, AI-Assisted, Chinese Drama, English Original, and Multilingual films welcome.',
    canonical: BASE + '/golden-feather-awards',
    h1: 'Golden Feather Awards',
    body: `<h1>Golden Feather Awards</h1>
<p>The Golden Feather Awards is the flagship festival and awards initiative of the Global Film Alliance, held in Hollywood, Los Angeles. The awards celebrate outstanding achievement in youth filmmaking and emerging independent cinema, spotlighting diverse narratives from creators around the world.</p>
<p>Categories welcome Student, AI-Assisted, Chinese Drama, English Original, and Multilingual films. Selected works are screened before industry audiences, and winners are honored at the awards ceremony.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/competition',
    title: 'GFA Global Youth Talent Competition | Hollywood',
    desc: 'A global performing arts competition for ages 6-17 presented by the Global Film Alliance, with finals in Hollywood, Los Angeles.',
    canonical: BASE + '/competition',
    h1: 'GFA Global Youth Talent Competition',
    body: `<h1>GFA Global Youth Talent Competition</h1>
<p>The GFA Global Youth Talent Competition is an international performing arts competition for young people ages 6-17, presented by the Global Film Alliance. Young performers compete across performance categories, with finalists invited to the finals in Hollywood, Los Angeles.</p>
<p>The competition gives talented youth a professional stage, expert evaluation, and a pathway into GFA film and performance programs.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/get-involved',
    title: 'Sponsor & Partner with GFA | Global Film Alliance',
    desc: 'Sponsorship, volunteer and partnership opportunities with Global Film Alliance. Contact office@gfafilm.org to get involved.',
    canonical: BASE + '/get-involved',
    h1: 'Get Involved with GFA',
    body: `<h1>Get Involved with GFA</h1>
<p>It takes a village to raise a filmmaker. The Global Film Alliance welcomes volunteers, mentors, and corporate partners who want to support youth film education and emerging filmmakers.</p>
<p>Volunteers help at summer camps, the Golden Feather Awards, and community screenings. Mentors — established Hollywood professionals — guide one or two emerging filmmakers. Corporate partners sponsor programs at Community ($1,000+), Silver ($5,000+), and Gold ($10,000+) levels, and every sponsorship dollar goes directly to GFA programs.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/donate',
    title: 'Donate to GFA | Tax-Deductible | EIN 33-4817276',
    desc: 'Support youth film education. GFA is a U.S. 501(c)(3) nonprofit, all donations tax-deductible. EIN: 33-4817276. One-time or monthly donations accepted.',
    canonical: BASE + '/donate',
    h1: 'Donate to the Global Film Alliance',
    body: `<h1>Donate to the Global Film Alliance</h1>
<p>Your gift opens the door for a talented filmmaker. Every dollar goes directly to helping film graduates break into the industry — and giving youth without resources a chance to discover their voice through film. Global Film Alliance, Inc. is a registered 501(c)(3) nonprofit organization; all donations are tax-deductible to the full extent permitted by law. EIN: 33-4817276.</p>
<h2>How to Give</h2>
<p><strong>By email:</strong> write to office@gfafilm.org with your intended amount and our team will send you secure payment instructions and issue your tax receipt. <strong>By check:</strong> payable to Global Film Alliance, Inc., mailed to 17800 Castleton St, Suite 173, City of Industry, CA 91748. <strong>By bank transfer:</strong> contact office@gfafilm.org for account details. Many employers match charitable gifts — ask your HR department and double your impact.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/short-drama',
    title: 'Short Drama Showcase | Global Film Alliance',
    desc: 'The GFA Short Drama Showcase is a featured category of the Golden Feather Awards, celebrating outstanding short-form storytelling from creators worldwide.',
    canonical: BASE + '/short-drama',
    h1: 'Short Drama Showcase',
    body: `<h1>Short Drama Showcase</h1>
<p>The Short Drama Showcase is a special featured category of the Golden Feather Awards, presented by the Global Film Alliance in Hollywood. It is a dedicated platform for production companies and creators to showcase short-form work, discover new talent, and build partnerships across global markets.</p>
<h2>Categories and Entry Fees</h2>
<p>Categories: English Original, Chinese Drama (with English subtitles), Multilingual, AI-Assisted, and Student Shorts. Entry fees: Early Bird $20 (Student $10), Regular $30 (Student $15), Late $40 (Student $20). Entries are submitted through the entry form on this page; our team reviews each entry and emails an invoice with payment instructions — no payment is taken online.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/contact',
    title: 'Contact GFA | Global Film Alliance',
    desc: 'Contact the Global Film Alliance: office@gfafilm.org, 626-677-8017, 17800 Castleton St, Suite 173, City of Industry, CA 91748.',
    canonical: BASE + '/contact',
    h1: 'Contact the Global Film Alliance',
    body: `<h1>Contact the Global Film Alliance</h1>
<p>We welcome inquiries about our programs, partnerships, sponsorships, and press. Reach the GFA office by email at office@gfafilm.org or by phone at 626-677-8017, or use the contact form on this page and our team will reply.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/contact-us',
    title: 'Contact Us | Global Film Alliance',
    desc: 'Contact the Global Film Alliance: office@gfafilm.org, 626-677-8017, 17800 Castleton St, Suite 173, City of Industry, CA 91748.',
    canonical: BASE + '/contact-us',
    h1: 'Contact the Global Film Alliance',
    body: `<h1>Contact the Global Film Alliance</h1>
<p>We welcome inquiries about our programs, partnerships, sponsorships, and press. Reach the GFA office by email at office@gfafilm.org or by phone at 626-677-8017, or use the contact form on this page and our team will reply.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/membership',
    title: 'Membership | Global Film Alliance',
    desc: 'The GFA membership framework for institutions, professionals, and emerging filmmakers. Apply by email at office@gfafilm.org.',
    canonical: BASE + '/membership',
    h1: 'GFA Membership',
    body: `<h1>GFA Membership</h1>
<p>Membership in the Global Film Alliance is a commitment to professional excellence and industry integrity. The GFA membership framework sets out institutional tiers and member benefits for organizations, professionals, and emerging filmmakers in good standing.</p>
<p>To apply for membership, contact the GFA office at office@gfafilm.org and our team will guide you through the application.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/policy/privacy',
    title: 'Privacy Policy | Global Film Alliance',
    desc: 'How the Global Film Alliance collects, uses, and protects personal information.',
    canonical: BASE + '/policy/privacy',
    h1: 'Privacy Policy',
    body: `<h1>Privacy Policy</h1>
<p>The Global Film Alliance respects your privacy. This policy explains what personal information we collect through this website and our programs, how we use it, and the choices you have. We collect information you provide directly — such as contact form submissions, program applications, and donations — and use it only to operate our programs and communicate with you. We do not sell personal information.</p>
<p>Questions about this policy: office@gfafilm.org.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy | Global Film Alliance',
    desc: 'How the Global Film Alliance collects, uses, and protects personal information.',
    canonical: BASE + '/privacy-policy',
    h1: 'Privacy Policy',
    body: `<h1>Privacy Policy</h1>
<p>The Global Film Alliance respects your privacy. This policy explains what personal information we collect through this website and our programs, how we use it, and the choices you have. We collect information you provide directly — such as contact form submissions, program applications, and donations — and use it only to operate our programs and communicate with you. We do not sell personal information.</p>
<p>Questions about this policy: office@gfafilm.org.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/policy/terms',
    title: 'Terms of Service | Global Film Alliance',
    desc: 'The terms governing use of the Global Film Alliance website and programs.',
    canonical: BASE + '/policy/terms',
    h1: 'Terms of Service',
    body: `<h1>Terms of Service</h1>
<p>These terms govern your use of the Global Film Alliance website. By using this site you agree to these terms. Content on this site is provided for general information about GFA programs; program details, schedules, and fees may change and are confirmed in writing by the GFA office.</p>
<p>Questions about these terms: office@gfafilm.org.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/terms-of-service',
    title: 'Terms of Service | Global Film Alliance',
    desc: 'The terms governing use of the Global Film Alliance website and programs.',
    canonical: BASE + '/terms-of-service',
    h1: 'Terms of Service',
    body: `<h1>Terms of Service</h1>
<p>These terms govern your use of the Global Film Alliance website. By using this site you agree to these terms. Content on this site is provided for general information about GFA programs; program details, schedules, and fees may change and are confirmed in writing by the GFA office.</p>
<p>Questions about these terms: office@gfafilm.org.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/policy/consent',
    title: 'Cookie Policy | Global Film Alliance',
    desc: 'How the Global Film Alliance website uses cookies and similar technologies.',
    canonical: BASE + '/policy/consent',
    h1: 'Cookie Policy',
    body: `<h1>Cookie Policy</h1>
<p>The Global Film Alliance website uses cookies and similar technologies to operate the site, remember preferences such as language, and understand aggregate site usage. You can control cookies through your browser settings. Continuing to use this site constitutes consent to our use of cookies as described in this policy.</p>
<p>Questions about this policy: office@gfafilm.org.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/cookie-policy',
    title: 'Cookie Policy | Global Film Alliance',
    desc: 'How the Global Film Alliance website uses cookies and similar technologies.',
    canonical: BASE + '/cookie-policy',
    h1: 'Cookie Policy',
    body: `<h1>Cookie Policy</h1>
<p>The Global Film Alliance website uses cookies and similar technologies to operate the site, remember preferences such as language, and understand aggregate site usage. You can control cookies through your browser settings. Continuing to use this site constitutes consent to our use of cookies as described in this policy.</p>
<p>Questions about this policy: office@gfafilm.org.</p>
${CONTACT_BLOCK}`,
  },
  {
    route: '/policy/content',
    title: 'Content Policy | Global Film Alliance',
    desc: 'Content standards for submissions and publications of the Global Film Alliance.',
    canonical: BASE + '/policy/content',
    h1: 'Content Policy',
    body: `<h1>Content Policy</h1>
<p>The Global Film Alliance maintains content standards for film submissions, program materials, and publications. Submitted works must be original or properly licensed, must comply with applicable law, and — for youth programs — must meet GFA youth protection standards. GFA may decline content that does not meet these standards.</p>
<p>Questions about this policy: office@gfafilm.org.</p>
${CONTACT_BLOCK}`,
  },
];

const template = readFileSync(join(DIST, 'index.html'), 'utf8');

function render(page) {
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`);
  html = html.replace(/(<meta name="description" content=")[^"]*(")/, `$1${page.desc}$2`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${page.canonical}$2`);
  html = html.replace('Global Film Alliance (GFA) - Empowering Youth and Filmmakers', page.h1);
  html = html.replace('<div id="root"></div>', `<div id="root"><main>${page.body}</main></div>`);
  return html;
}

for (const page of PAGES) {
  const html = render(page);
  if (!html.includes(page.title)) throw new Error('title not applied for ' + page.route);
  if (!html.includes('<main>')) throw new Error('body not applied for ' + page.route);
  if (page.route === '/') {
    writeFileSync(join(DIST, 'index.html'), html);
  } else {
    const dir = join(DIST, page.route);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), html);
  }
  process.stdout.write('prerendered ' + page.route + '\n');
}
process.stdout.write('prerender complete: ' + PAGES.length + ' pages\n');
