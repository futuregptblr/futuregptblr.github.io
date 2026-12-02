import { useState } from 'react';
import { Tag, Ticket } from 'lucide-react';
import { FeaturedSlider, FeaturedSlide } from './FeaturedSlider';

type SocialLink = {
  href: string;
  label: string;
  icon: string;
};

type FooterLink = {
  href: string;
  label: string;
};

const createPartnershipFooter = (
  eventName: string,
  socialLinks: SocialLink[],
  label: string,
  organizer: string,
  host?: string,
  additionalLinks: FooterLink[] = [],
) => (
  <div className="border-t border-white/10 mt-8 pt-6">
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
      {socialLinks.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap justify-center">
          <span className="text-xs text-slate-500 mr-1">Follow:</span>
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${eventName} ${social.label}`}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-300 hover:bg-orange-500/20 hover:border-orange-500/50 hover:text-orange-300 transition-all text-xs font-bold"
            >
              {social.icon}
            </a>
          ))}
        </div>
      )}

      <div className="text-xs text-slate-500 text-center sm:text-right">
        {label}: <span className="text-slate-400 font-semibold">{organizer}</span>
        {host && (
          <>
            {' '}
            - Hosted by: <span className="text-slate-400 font-semibold">{host}</span>
          </>
        )}
      </div>
    </div>
    {additionalLinks.length > 0 && (
      <div className="mt-4 text-center text-xs text-slate-500">
        <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2">
          {additionalLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-300 text-sm font-semibold underline decoration-orange-400 underline-offset-2 hover:text-orange-200"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    )}
  </div>
);

function WorldSummit2027Details() {
  const [copyStatus, setCopyStatus] = useState('');

  const copyDiscountCode = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is unavailable in this browser.');
      }
      await navigator.clipboard.writeText('FUTUREGPT20');
      setCopyStatus('Code copied to clipboard.');
    } catch {
      setCopyStatus('Copy unavailable. Select FUTUREGPT20 above and copy it.');
    }
  };

  return (
    <div className="border-t border-white/10 mt-8 pt-6 text-left">
      <details className="group">
        <summary className="mx-auto w-fit cursor-pointer rounded-full border border-orange-400/40 bg-orange-500/10 px-5 py-2.5 text-center text-sm font-bold text-orange-200 transition-colors hover:bg-orange-500/20 focus:outline-none focus:ring-2 focus:ring-orange-300">
          Explore both summits, community offer and event details
        </summary>
        <div className="mt-8 space-y-8">
          <section aria-labelledby="wsai27-summits">
            <h3 id="wsai27-summits" className="mb-4 text-center text-xl font-extrabold text-white sm:text-2xl">
              🚀 Two Global Summits. One AI Community.
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-xl border border-white/10 bg-white/5 p-5">
                <h4 className="text-sm font-extrabold tracking-wide text-orange-300">
                  📍 WORLD SUMMIT AI AMERICAS
                </h4>
                <p className="mt-3 text-sm text-slate-300">📅 7–8 April 2027</p>
                <p className="mt-1 text-sm text-slate-300">📌 Montréal, Canada</p>
              </article>
              <article className="rounded-xl border border-white/10 bg-white/5 p-5">
                <h4 className="text-sm font-extrabold tracking-wide text-orange-300">
                  📍 WORLD SUMMIT AI AMSTERDAM
                </h4>
                <p className="mt-3 text-sm text-slate-300">📅 6–7 October 2027</p>
                <p className="mt-1 text-sm text-slate-300">📌 Amsterdam, Netherlands</p>
              </article>
            </div>
          </section>

          <section aria-labelledby="wsai27-highlights">
            <h3 id="wsai27-highlights" className="mb-4 text-center text-xl font-extrabold text-white">
              What can you expect?
            </h3>
            <ul className="mx-auto grid max-w-5xl gap-x-8 gap-y-3 text-sm leading-relaxed text-slate-300 sm:grid-cols-2">
              <li>Conversations with global AI leaders and pioneering researchers.</li>
              <li>Insights into Generative AI, Agentic AI and emerging technologies.</li>
              <li>Real-world AI applications and enterprise transformation.</li>
              <li>Startup showcases, investment opportunities and collaborations.</li>
              <li>Discussions around AI security, governance, ethics and responsible innovation.</li>
              <li>Networking with the people shaping the next generation of AI.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-orange-400/30 bg-orange-500/10 p-5 sm:p-7" aria-labelledby="wsai27-offer">
            <h3 id="wsai27-offer" className="text-center text-xl font-extrabold text-white sm:text-2xl">
              🤝 A Special Opportunity for the FutureGPT Community!
            </h3>
            <p className="mt-3 text-center leading-relaxed text-slate-300">
              We are pleased to bring our community an exclusive <strong className="text-orange-300">20% discount</strong> on registration for both summits.
            </p>
            <div className="mx-auto mt-5 flex max-w-md flex-col items-center justify-center gap-3 rounded-xl border border-orange-300/30 bg-slate-950/50 p-4 sm:flex-row">
              <div className="text-center sm:text-left">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">🎟️ Exclusive Registration Code</p>
                <code className="mt-1 block select-all text-2xl font-extrabold tracking-widest text-orange-300">FUTUREGPT20</code>
              </div>
              <button
                type="button"
                onClick={copyDiscountCode}
                className="rounded-full border border-orange-400/50 px-4 py-2 text-sm font-bold text-orange-200 transition-colors hover:bg-orange-500/15 focus:outline-none focus:ring-2 focus:ring-orange-300"
              >
                Copy code
              </button>
            </div>
            <p className="mt-2 min-h-5 text-center text-xs text-slate-400" role="status" aria-live="polite">
              {copyStatus}
            </p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="https://ti.to/inspiredminds/world-summit-ai-americas-2027/discount/FUTUREGPT20"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-6 py-3 text-center text-sm font-bold text-white shadow-lg transition-all hover:from-orange-400 hover:to-pink-400"
              >
                Register for Montréal
              </a>
              <a
                href="https://ti.to/inspiredminds/world-summit-ai-2027/discount/FUTUREGPT20"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-orange-400/60 px-6 py-3 text-center text-sm font-bold text-orange-200 transition-colors hover:bg-orange-500/10"
              >
                Register for Amsterdam
              </a>
            </div>
          </section>

          <section aria-labelledby="wsai27-websites">
            <h3 id="wsai27-websites" className="mb-3 text-center text-lg font-bold text-white">
              Explore the events
            </h3>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
              <a
                href="https://worldsummit.ai/?utm_campaign=59738969-WSAI27%20-%20Partnership%20-%20FutureGpt&utm_source=WSAI27%20-%20Partnership%20-%20FutureGpt"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-orange-300 underline decoration-orange-400/60 underline-offset-4 hover:text-orange-200"
              >
                Amsterdam official event website
              </a>
              <a
                href="https://americas.worldsummit.ai/?utm_campaign=59738472-WSAIAM27%20-%20Partnership%20-%20FutureGpt%20&utm_source=WSAIAM27%20-%20Partnership%20-%20FutureGpt"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-orange-300 underline decoration-orange-400/60 underline-offset-4 hover:text-orange-200"
              >
                Montréal official event website
              </a>
            </div>
          </section>

          <section className="border-t border-white/10 pt-6 text-center leading-relaxed text-slate-300">
            <p>
              At FutureGPT, we believe the future of AI belongs to those who collaborate, experiment and turn ideas into meaningful impact.
            </p>
            <p className="mt-3">
              Let's connect with the global AI ecosystem and join the conversations shaping tomorrow.
            </p>
            <p className="mt-3 font-bold text-orange-300">See you in Montréal and Amsterdam!</p>
          </section>
        </div>
      </details>
    </div>
  );
}

const partnershipSlides: FeaturedSlide[] = [
  {
    image: '/WAI2027_banner.png',
    imageAlt: 'World Summit AI 2027 banner',
    badge: 'FutureGPT – Official Community Partner',
    title: 'World Summit AI 2027',
    subtitle: 'The Global AI Community Is Coming Together. Will You Be There?',
    description:
      "Introducing World Summit AI 2027 – one of the world's leading global gatherings dedicated to Artificial Intelligence and emerging technologies. Since its launch in 2017, World Summit AI has brought together influential AI researchers, technology leaders, enterprise executives, startup founders, investors, policymakers and innovators to explore the opportunities, challenges and real-world applications of AI.",
    footer: <WorldSummit2027Details />,
  },
  {
    image: '/GITEX_GLOBAL.jpeg',
    imageAlt: 'GITEX GLOBAL 2026, 7-11 December 2026, Dubai, UAE',
    badge: 'FutureGPT – Official Media Partner & Ecosystem Partner',
    title: 'GITEX GLOBAL 2026',
    subtitle: "The World's Largest Tech & AI Show",
    description:
      "GITEX GLOBAL 2026, the world's largest tech & AI show, returns for its 46th edition from 7–11 December 2026 in Dubai, with 200,000+ tech executives from 180+ countries, 6,000+ exhibiting companies, and 400+ government entities expected to participate.\n\nThe event opens with the invite-only GITEX Summit on 7 December at Dubai World Trade Centre, followed by the GITEX GLOBAL Expo from 8–11 December at Dubai Exhibition Centre, Expo City Dubai, alongside Expand North Star and LivX.\n\nExplore AI infrastructure and data centres, energy technology, quantum technology, mobility, robotics, agentic AI and cybersecurity. Discover emerging solutions, connect with industry leaders and build partnerships to accelerate business growth.",
    location: 'Dubai World Trade Centre & Dubai Exhibition Centre, Expo City Dubai, UAE',
    date: '7–11 December 2026',
    primaryCta: {
      label: 'Get Tickets – Visitor',
      href: 'https://visit.gitex.com/?sub_event=GLOBAL&utm_source=partner&utm_medium=referral&utm_campaign=gitex_global_2026&utm_content=power_pack_get_tickets&utm_term=visprom',
      icon: <Ticket className="w-4 h-4" />,
    },
    secondaryCta: {
      label: 'Book a Stand – Exhibitor',
      href: 'https://mktg.gitex.com/BookAStand2026?utm_source=partner&utm_medium=referral&utm_campaign=gitex_global_2026&utm_content=power_pack_book_stand&utm_term=exprom',
      icon: <Tag className="w-4 h-4" />,
      variant: 'secondary',
    },
    footer: createPartnershipFooter(
      'GITEX GLOBAL 2026',
      [],
      'For More Information',
      'Visit GITEX GLOBAL 2026',
      undefined,
      [
        {
          label: 'Ecosystem Partner Enquiry',
          href: 'https://mktg.gitex.com/GITEX2026EcosystemPartnerApplication?utm_source=partner&utm_medium=referral&utm_campaign=gitex_global_2026&utm_content=power_pack_ecosystem_enquiry',
        },
        {
          label: 'Become a Speaker',
          href: 'https://mktg.gitex.com/GITEX2026SpeakerInterest?utm_source=partner&utm_medium=referral&utm_campaign=gitex_global_2026&utm_content=power_pack_speaker_interest',
        },
      ],
    ),
  },
  {
    image: '/gitex_banner.jpg',
    imageAlt: 'GITEX AI KAZAKHSTAN 2026, 4-5 May 2026, Atakent IEC, Almaty, Kazakhstan',
    badge: 'FutureGPT - Official Community Partner',
    title: 'GITEX AI KAZAKHSTAN 2026',
    subtitle: '20 Global Leaders. 1 Room. Zero Second Chances.',
    description:
      'From governments to global tech giants, the world is landing in Almaty. On 4-5 May 2026, Atakent IEC, Almaty, Kazakhstan will bring together global leaders, investors and senior decision makers shaping the future of AI, digital economies and startup growth across Central Asia and the Caucasus as part of the GITEX GLOBAL network.',
    location: 'Atakent IEC, Almaty, Kazakhstan',
    date: '4-5 May 2026',
    primaryCta: {
      label: 'Register to Visit',
      href: 'https://visit.gitexcac.com/',
      icon: <Ticket className="w-4 h-4" />,
    },
    secondaryCta: {
      label: 'Book a Stand',
      href: 'https://event.gitexcac.com/enterprise-enquiry-2026',
      icon: <Tag className="w-4 h-4" />,
      variant: 'secondary',
    },
    tags: ['#GITEXAIKAZAKHSTAN', '#GitexKazakhstan2026', '#AIKazakhstan', '#CentralAsiaTech'],
    footer: createPartnershipFooter(
      'GITEX AI Kazakhstan',
      [
        { href: 'https://www.linkedin.com/company/gitexaikazakhstan/', label: 'LinkedIn', icon: 'in' },
        { href: 'https://www.instagram.com/gitexaikazakhstan/', label: 'Instagram', icon: 'IG' },
        { href: 'https://www.threads.com/@gitexaikazakhstan', label: 'Threads', icon: '@' },
        { href: 'https://www.facebook.com/gitexaikazakhstan', label: 'Facebook', icon: 'f' },
      ],
      'Accelerated by',
      'GITEX GLOBAL',
      'Ministry of AI & Digital Development, Kazakhstan',
    ),
  },
  {
    image: '/bsides_banner.png',
    imageAlt: 'BSides Bangalore 2026, Annual Cyber Security Conference',
    badge: 'FutureGPT - Official Community Partner',
    title: 'BSides Bangalore 2026',
    subtitle: 'Annual Cyber Security Conference',
    description:
      'BSides Bangalore is a community-driven cybersecurity conference bringing together security researchers, ethical hackers, students, industry experts, and technology leaders to exchange knowledge, showcase research, and discuss emerging security challenges.',
    venue: 'Bangalore, India',
    date: '9 July 2026',
    time: '9:00 AM - 6:00 PM',
    primaryCta: {
      label: 'Register Now',
      // TODO: Replace with the production BSides Bangalore registration URL.
      href: '#',
      icon: <Ticket className="w-4 h-4" />,
    },
    secondaryCta: {
      label: 'Conference Details',
      // TODO: Replace with the production BSides Bangalore conference details URL.
      href: '#',
      icon: <Tag className="w-4 h-4" />,
      variant: 'secondary',
    },
    tags: ['#BSidesBangalore', '#CyberSecurity', '#SecurityResearch', '#EthicalHacking'],
    footer: createPartnershipFooter(
      'BSides Bangalore',
      [
        // TODO: Replace placeholder social URLs with production BSides Bangalore links.
        { href: '#', label: 'LinkedIn', icon: 'in' },
        { href: '#', label: 'Instagram', icon: 'IG' },
        { href: '#', label: 'Website', icon: 'www' },
      ],
      'Organized by',
      'BSides Bangalore',
    ),
  },
  {
    image: '/gisec_banner.png',
    imageAlt: 'GISEC GLOBAL 2026, Middle East and Africa largest cybersecurity event',
    badge: 'FutureGPT - Official Community Partner',
    title: 'GISEC GLOBAL 2026',
    subtitle: "Middle East & Africa's Largest Cybersecurity Event",
    description:
      "GISEC GLOBAL is a premier cybersecurity exhibition and conference in Dubai, connecting cybersecurity professionals, government agencies, global enterprises, CISOs, ethical hackers, startups, investors, and innovators to explore emerging threats and the future of AI-driven security.",
    venue: 'Dubai Exhibition Centre (DEC), Expo City, Dubai, UAE',
    date: '16-18 September 2026',
    time: '10:00 AM - 6:00 PM, subject to organizer schedule',
    primaryCta: {
      label: 'Register Now',
      // TODO: Replace with the production GISEC GLOBAL registration URL.
      href: '#',
      icon: <Ticket className="w-4 h-4" />,
    },
    secondaryCta: {
      label: 'Conference Details',
      // TODO: Replace with the production GISEC GLOBAL conference details URL.
      href: '#',
      icon: <Tag className="w-4 h-4" />,
      variant: 'secondary',
    },
    tags: ['#GISECGLOBAL', '#CyberSecurity', '#AISecurity', '#Dubai'],
    footer: createPartnershipFooter(
      'GISEC GLOBAL',
      [
        // TODO: Replace placeholder social URLs with production GISEC GLOBAL links.
        { href: '#', label: 'LinkedIn', icon: 'in' },
        { href: '#', label: 'Instagram', icon: 'IG' },
        { href: '#', label: 'Website', icon: 'www' },
      ],
      'Organized by',
      'GISEC GLOBAL',
      'Dubai Exhibition Centre, Expo City Dubai',
    ),
  },
  {
    image: '/WorldsummitAI_banner.png',
    imageAlt: 'World Summit AI 2026 - FutureGPT Community Partnership',
    badge: 'FutureGPT - Official Community Partner',
    title: 'World Summit AI 2026',
    subtitle: 'FutureGPT x World Summit AI 2026 | Community Partnership',
    description:
      "We're excited to announce that FutureGPT is joining World Summit AI 2026 as a Community Partner!\n\nWorld Summit AI is one of the leading global gatherings for the AI ecosystem, bringing together 10,000+ attendees, 300+ speakers, 100+ exhibitors, founders, researchers, investors, enterprises, policymakers, and AI innovators under one roof.\n\nThis year marks the 10th Anniversary of World Summit AI, with discussions spanning AI innovation, enterprise adoption, AI safety, governance, startups, emerging technologies, and the future of AI.\n\nAs a FutureGPT community, we're excited to connect our members with a global AI ecosystem, new ideas, meaningful collaborations, and the people shaping what comes next in artificial intelligence.\n\nFutureGPT Community Offer: Use code FUTUREGPT20 for 20% OFF your ticket.\n\nLet's connect, collaborate and shape the future of AI together.",
    location: 'Taets Art & Event Park, Amsterdam',
    date: '7-8 October 2026',
    primaryCta: {
      label: 'Learn More & Register',
      href: 'https://ti.to/inspiredminds/world-summit-ai-2026/discount/FUTUREGPT20',
      icon: <Ticket className="w-4 h-4" />,
    },
  },
];

export function GitexBanner() {
  return (
    <FeaturedSlider
      title="Community Partnership Highlights"
      subtitle={
        <>
          <p className="text-xl sm:text-2xl font-bold text-white">
            Big opportunities begin with <span className="text-orange-300">strong communities</span>.
          </p>
          <div className="mx-auto my-3 h-0.5 w-12 rounded-full bg-orange-400" aria-hidden="true" />
          <p className="text-sm sm:text-base text-slate-400">
            Together, we're opening doors to the people, ideas, and innovations shaping tomorrow.
          </p>
        </>
      }
      slides={partnershipSlides}
    />
  );
}
