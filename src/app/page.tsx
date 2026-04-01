'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, FileText, History, Mail, Menu, MessageSquareText, Search, ShieldCheck, Workflow, X } from 'lucide-react';
import { absoluteUrl, site } from '@/lib/site';
import Image from 'next/image';
import { useRef, useState } from 'react';

const simulationSteps = [
  {
    speaker: 'Candidate',
    stage: 'Search',
    line: 'Find product design roles with strong writing culture, remote-first teams, and serious AI product work.',
    detail: 'CoffeeRMS captures role, level, location, and skill intent directly from the conversation.'
  },
  {
    speaker: 'CoffeeRMS',
    stage: 'Match',
    line: 'A strong match is found and the application flow is prepared instantly.',
    detail: 'Resume, portfolio, salary expectations, and preferences are attached to the role automatically.',
    jobTitle: 'Senior Product Designer',
    company: 'Northstar Labs',
    tags: ['94% fit', 'Remote', 'Design systems']
  },
  {
    speaker: 'CoffeeRMS',
    stage: 'Screen',
    line: 'Screening is triggered the moment the application is submitted.',
    detail: 'Pre-screen answers, fit signals, and interview readiness are generated without manual ops.',
    tags: ['Screening queued', 'Fit score ready', 'Interview ready']
  },
  {
    speaker: 'Recruiter',
    stage: 'Review',
    line: 'Recruiters review structured evidence instead of chasing scattered context.',
    detail: 'CoffeeRMS turns a live conversation into an actionable shortlist with transcripts, scores, and hiring next steps.'
  }
];

const journey = [
  {
    label: 'Ask',
    title: 'Candidates already describe the next job they want in plain language.',
    description:
      'They are not searching with filters first. They are asking ChatGPT for a role that fits their skills, salary range, location, and ambition.'
  },
  {
    label: 'Apply',
    title: 'The best moment to capture intent is inside that same conversation.',
    description:
      'CoffeeRMS turns the chat into an application flow so the candidate can share a resume, links, and answers without dropping into a clunky ATS.'
  },
  {
    label: 'Advance',
    title: 'The conversation keeps moving after the application is submitted.',
    description:
      'Screening, shortlisting, and interview invites can all continue from the same ChatGPT-native journey while CoffeeRMS runs the hiring operations underneath.'
  }
];

const system = [
  {
    number: '01',
    title: 'Publish roles where chat intent already exists',
    description:
      'CoffeeRMS exposes your jobs to a candidate behavior that already feels natural: asking ChatGPT what to do next.'
  },
  {
    number: '02',
    title: 'Capture structured hiring data automatically',
    description:
      'Every answer, resume, link, and qualification step becomes clean recruiting data instead of disappearing into an untracked conversation.'
  },
  {
    number: '03',
    title: 'Move straight into AI screening and interviews',
    description:
      'Once intent is captured, CoffeeRMS scores applicants, runs secure interview steps, and hands your team a shortlist with evidence.'
  }
];

const control = [
  {
    title: 'Verified applicant trail',
    description:
      'You keep a complete operational record behind every ChatGPT application, including candidate answers, attached profiles, and decision history.'
  },
  {
    title: 'Interview evidence, not black-box hype',
    description:
      'CoffeeRMS stores transcripts, recordings, scoring logic, and role-fit summaries so recruiters can review the reasoning before moving forward.'
  },
  {
    title: 'Your team stays in control',
    description:
      'ChatGPT becomes the top-of-funnel experience for candidates. CoffeeRMS remains the system of action, approvals, and hiring judgment for your team.'
  }
];

type PlatformPillar = {
  key: 'copilot' | 'candidates' | 'interview';
  eyebrow: string;
  badge: string;
  title: string;
  description: string;
  supporting: string;
  chips: string[];
  bullets: string[];
  prompt?: string;
  response?: string;
  image?: string;
  alt?: string;
  score?: string;
  outcome?: string;
  candidate?: string;
  role?: string;
  campaign?: string;
  summary?: string;
  signals?: string[];
  flags?: string[];
  outputs?: string[];
};

const platformPillars: PlatformPillar[] = [
  {
    key: 'copilot',
    eyebrow: 'Recruiter Co-pilot',
    badge: 'Chat-native command center',
    title: 'Sync every recruiter conversation back into CoffeeRMS.',
    description:
      'Recruiters can work in ChatGPT or another LLM and sync every question, answer, and next action back into CoffeeRMS.',
    supporting:
      'It becomes the command layer for campaign lookups, candidate matching, history, and recruiter actions.',
    chips: ['External LLM sync', 'Shared chat history', 'Structured recruiter answers'],
    bullets: [
      'Keep searches, campaign lookups, and recruiter commands in one workspace.',
      'Return live counts and candidate actions as structured cards.',
      'Keep answers auditable with visible status context.'
    ],
    image: '/photos/ai.png',
    alt: 'CoffeeRMS AI copilot interface inside the recruiter workspace.'
  },
  {
    key: 'candidates',
    eyebrow: 'Candidates + ATS management',
    badge: 'Profile, pipeline, and deep research',
    title: 'Review the candidate record, generated research, and team actions in one place.',
    description:
      'CoffeeRMS keeps shortlist decisions, resume sharing, communication, profile URLs, and AI research in one pipeline.',
    supporting:
      'The candidate profile becomes one place for fit score, signals, pre-screen answers, and team collaboration.',
    chips: ['ATS pipeline', 'Deep research', 'Resume sharing', 'Team communication'],
    bullets: [
      'Generate candidate URLs and grounded research from resume and profile data.',
      'Show fit score, recruiter summary, projects, signals, and risk flags together.',
      'Keep status changes, emails, shared resumes, and history on one record.'
    ],
    score: '25%',
    outcome: 'Poor match',
    candidate: 'PULLA KRISHNA SAI HARSHINI',
    role: 'AI Engineer',
    campaign: 'AI Engineer',
    summary:
      'Strong MERN, AWS, and API testing base, but limited proof of production AI and ML work.',
    signals: ['LinkedIn + GitHub verified', 'Recruiter summary generated', 'Pre-screening answers reviewed'],
    flags: [
      'AI framework answers were nonsensical.',
      'Claimed AI experience is not backed by listed projects.',
      'Current evidence points to a stronger full-stack or cloud fit.'
    ],
    image: '/photos/candidate.jpeg',
    alt: 'CoffeeRMS candidate profile and deep research view.'
  },
  {
    key: 'interview',
    eyebrow: 'AI Interviewer',
    badge: 'Automated first screening',
    title: 'Run AI screening and interviews in one connected first-round flow.',
    description:
      'Mark a candidate fit, send the pre-screen form, review responses, and launch the AI interview.',
    supporting:
      'CoffeeRMS sends transcripts, scorecards, and evaluation back to recruiters.',
    chips: ['Tokenized pre-screen form', 'LiveKit interview room', 'Transcript sync', 'AI evaluation'],
    bullets: [
      'Send a branded pre-screen form after shortlist.',
      'Review structured answers directly in RMS.',
      'Return transcript, score, summary, and action points.'
    ],
    outputs: ['Transcript', 'Scorecard', 'Summary', 'Action points', 'Ratings']
  }
];

const candidateTabs = ['General Info', 'Deep Research', 'Pre-Screening Answers'];

const aiToolSupport = [
  {
    label: 'Claude AI',
    image: '/photos/Claude-ai-logo.webp',
    alt: 'Claude AI logo',
    tileClassName: 'bg-white'
  },
  {
    label: 'OpenClaw',
    image: '/photos/openclaw.png',
    alt: 'OpenClaw logo',
    tileClassName: 'bg-[#090909]'
  },
  {
    label: 'Kimi',
    image: '/photos/Kimi-logo-2025.png',
    alt: 'Kimi logo',
    tileClassName: 'bg-[#090909]'
  }
];

const interviewFlow = [
  {
    title: 'Shortlist candidate as fit',
    detail: 'Create the pre-screen link and move the candidate into screening.'
  },
  {
    title: 'Collect pre-screening responses',
    detail: 'Validate answers and move the candidate to review.'
  },
  {
    title: 'Provision AI interview context',
    detail: 'Load candidate details, resume, JD, room link, and duration.'
  },
  {
    title: 'Run the live AI interview',
    detail: 'Run the guided interview and evaluate JD alignment.'
  },
  {
    title: 'Push recruiter-ready outputs back to RMS',
    detail: 'Return transcripts, scorecards, summaries, and next steps.'
  }
];

function getPillarCards(pillar: PlatformPillar) {
  if (pillar.key === 'copilot') {
    return [
      {
        title: 'Chat-native command center',
        description: pillar.bullets[0],
        icon: MessageSquareText
      },
      {
        title: 'Previous chats and search history',
        description: pillar.supporting,
        icon: History
      },
      {
        title: 'Candidate and campaign actions',
        description: pillar.bullets[1],
        icon: Workflow
      },
      {
        title: 'Governed enterprise responses',
        description: pillar.bullets[2],
        icon: ShieldCheck
      }
    ];
  }

  if (pillar.key === 'candidates') {
    return [
      {
        title: 'Deep research',
        description: pillar.bullets[0],
        icon: Search
      },
      {
        title: 'ATS pipeline',
        description: pillar.bullets[2],
        icon: Workflow
      },
      {
        title: 'Fit score and risk review',
        description: pillar.bullets[1],
        icon: ShieldCheck
      },
      {
        title: 'Resume and recruiter summary',
        description: pillar.summary ?? '',
        icon: FileText
      }
    ];
  }

  return [
    {
      title: 'Pre-screening form',
      description: pillar.bullets[0],
      icon: Mail
    },
    {
      title: 'Form responses review',
      description: pillar.bullets[1],
      icon: Search
    },
    {
      title: 'Live AI interview',
      description: pillar.supporting,
      icon: MessageSquareText
    },
    {
      title: 'Transcript and scorecard',
      description: pillar.outputs?.join(' · ') ?? '',
      icon: ShieldCheck
    }
  ];
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${absoluteUrl('/')}#organization`,
      name: site.companyName,
      url: absoluteUrl('/'),
      logo: absoluteUrl('/opengraph-image'),
      description: site.description,
    },
    {
      '@type': 'WebSite',
      '@id': `${absoluteUrl('/')}#website`,
      url: absoluteUrl('/'),
      name: site.name,
      description: site.description,
      publisher: {
        '@id': `${absoluteUrl('/')}#organization`,
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${absoluteUrl('/')}#software`,
      name: site.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: absoluteUrl('/'),
      image: absoluteUrl('/opengraph-image'),
      description: site.description,
      publisher: {
        '@id': `${absoluteUrl('/')}#organization`,
      },
    },
  ],
};

const walkthroughWhatsappUrl = `https://wa.me/919625001698?text=${encodeURIComponent("I'm interested")}`;

export default function Home() {
  const heroRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <div className="min-h-screen bg-[var(--coffee-cream)] text-[var(--coffee-ink)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 border-b border-[var(--coffee-line)] bg-[color:rgba(247,239,230,0.74)] backdrop-blur-xl"
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8">
          <a href="#top" className="flex items-center gap-3 text-[var(--coffee-ink)]">
            <span className="h-3 w-3 rounded-full bg-[var(--coffee-copper)]" />
            <span className="font-heading text-[1.7rem] font-semibold tracking-[-0.04em] sm:text-3xl">
              Coffee<span className="text-[var(--coffee-clay)]">RMS</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-semibold text-[var(--coffee-muted)] md:flex">
            <a href="#story" className="transition-colors hover:text-[var(--coffee-ink)]">Story</a>
            <a href="#system" className="transition-colors hover:text-[var(--coffee-ink)]">System</a>
            <a href="#control" className="transition-colors hover:text-[var(--coffee-ink)]">Control</a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={walkthroughWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[var(--coffee-ink)] px-3 py-2 text-[11px] font-semibold leading-none text-[var(--coffee-cream)] transition-transform duration-300 hover:scale-[1.02]"
            >
              Walkthrough
            </a>
            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--coffee-line-strong)] bg-[color:rgba(255,250,245,0.55)] text-[var(--coffee-ink)]"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          <a
            href={walkthroughWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-[var(--coffee-ink)] px-5 py-2.5 text-sm font-semibold text-[var(--coffee-cream)] transition-transform duration-300 hover:scale-[1.02] md:inline-flex"
          >
            Book a walkthrough
          </a>
        </nav>

        {isMobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="border-t border-[var(--coffee-line)] px-4 pb-4 md:hidden"
          >
            <div className="mx-auto max-w-7xl rounded-[1.5rem] bg-[color:rgba(255,250,245,0.72)] p-3 backdrop-blur-sm">
              <div className="flex flex-col">
                <a
                  href="#story"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-[1rem] px-4 py-3 text-sm font-semibold text-[var(--coffee-ink)] transition-colors hover:bg-[color:rgba(255,255,255,0.55)]"
                >
                  Story
                </a>
                <a
                  href="#system"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-[1rem] px-4 py-3 text-sm font-semibold text-[var(--coffee-ink)] transition-colors hover:bg-[color:rgba(255,255,255,0.55)]"
                >
                  System
                </a>
                <a
                  href="#control"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-[1rem] px-4 py-3 text-sm font-semibold text-[var(--coffee-ink)] transition-colors hover:bg-[color:rgba(255,255,255,0.55)]"
                >
                  Control
                </a>
                <a
                  href={walkthroughWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-[var(--coffee-ink)] px-4 py-3 text-sm font-semibold text-[var(--coffee-cream)]"
                >
                  Book a walkthrough
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </motion.header>

      <main id="top" className="pt-20">
        <section ref={heroRef} className="relative flex min-h-[100svh] items-center overflow-hidden border-b border-[var(--coffee-line)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(221,141,91,0.22),transparent_34%),linear-gradient(135deg,var(--coffee-cream)_0%,var(--coffee-mist)_42%,var(--coffee-sand)_100%)]" />

          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(247,239,230,0.97)_0%,rgba(247,239,230,0.93)_46%,rgba(247,239,230,0.72)_68%,rgba(247,239,230,0.14)_100%)]" />
  
          <motion.div
            style={{ y: heroY }}
            className="relative z-10 mx-auto w-full max-w-7xl px-6 py-14 sm:px-8 lg:py-20"
          >
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(300px,420px)] lg:gap-16">
              <div className="max-w-4xl">
                <h1 className="font-heading text-[clamp(4.5rem,16vw,11rem)] leading-[0.88] tracking-[-0.08em] text-[var(--coffee-ink)]">
                  Coffee<span className="text-[var(--coffee-clay)]">RMS</span>
                </h1>

                <motion.h2
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="mt-6 max-w-3xl font-heading text-4xl leading-[0.95] tracking-[-0.05em] text-[var(--coffee-ink)] sm:text-5xl lg:text-6xl"
                >
                  Turn ChatGPT into your hiring channel.
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.8 }}
                  className="mt-6 max-w-2xl text-lg leading-8 text-[var(--coffee-muted)] sm:text-xl"
                >
                  CoffeeRMS captures intent inside the conversation itself, turning a simple exchange into discovery, application, screening, and hiring momentum.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="mt-10 flex flex-col gap-4 sm:flex-row"
                >
                  <a
                    href="https://chatgpt.com/c/69c3bda6-890c-8322-a187-2084a651741b"
                    className="inline-flex items-center justify-center gap-3 rounded-full bg-[var(--coffee-ink)] px-8 py-4 text-base font-semibold text-[var(--coffee-cream)] shadow-[0_18px_44px_rgba(39,24,19,0.18)] transition-transform duration-300 hover:scale-[1.02]"
                  >
                    Launch conversational hiring
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                    >
                      <ArrowRight className="h-5 w-5" />
                    </motion.span>
                  </a>
                </motion.div>
              </div>

              <div className="relative mx-auto w-full max-w-[340px] lg:mr-0 lg:max-w-[420px]">
                <div className="absolute left-4 right-10 top-16 h-28 bg-[radial-gradient(circle,rgba(221,141,91,0.22),transparent_72%)] blur-3xl" />
                <div className="relative border-l border-[var(--coffee-line-strong)] pl-8">
                  <motion.div
                    animate={{ y: [0, 112, 228, 344] }}
                    transition={{ duration: 7.5, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
                    className="absolute left-[-1px] top-2 h-16 w-[3px] bg-[var(--coffee-copper)]"
                  />

                  <div className="space-y-8">
                    {simulationSteps.map((item, index) => (
                      <motion.div
                        key={`${item.speaker}-${index}`}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: [0.32, 1, 1, 0.48], x: [18, 0, 0, -4] }}
                        transition={{
                          duration: 7.5,
                          delay: index * 0.7,
                          repeat: Infinity,
                          repeatDelay: 1.2,
                          ease: 'easeInOut'
                        }}
                        className="relative"
                      >
                        <motion.span
                          animate={{ scale: [0.9, 1.2, 0.9], opacity: [0.45, 1, 0.45] }}
                          transition={{
                            duration: 2.2,
                            delay: index * 0.7,
                            repeat: Infinity,
                            repeatDelay: 1.2,
                            ease: 'easeInOut'
                          }}
                          className="absolute -left-[2.2rem] top-1.5 h-3 w-3 rounded-full border border-[var(--coffee-copper)] bg-[var(--coffee-cream)]"
                        />

                        <div className="flex items-baseline justify-between gap-4">
                          <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--coffee-muted)]">
                            {item.speaker}
                          </div>
                          <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--coffee-clay)]">
                            {item.stage}
                          </div>
                        </div>

                        <p className="mt-2 font-heading text-[1.25rem] leading-[1.02] tracking-[-0.045em] text-[var(--coffee-ink)] sm:text-[1.45rem]">
                          {item.line}
                        </p>

                        <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--coffee-muted)] sm:text-[0.97rem]">
                          {item.detail}
                        </p>

                        {'company' in item && item.company ? (
                          <div className="mt-4 border-l-2 border-[var(--coffee-clay)] pl-4">
                            <div className="font-heading text-lg leading-none tracking-[-0.04em] text-[var(--coffee-ink)]">
                              {item.jobTitle}
                            </div>
                            <div className="mt-1 text-sm text-[var(--coffee-muted)]">{item.company}</div>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {item.tags?.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-[var(--coffee-line)] bg-[color:rgba(255,255,255,0.56)] px-2.5 py-1 text-[11px] font-semibold text-[var(--coffee-ink)]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        {'tags' in item && item.tags && !('company' in item && item.company) ? (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-[var(--coffee-sand)] px-2.5 py-1 text-[11px] font-semibold text-[var(--coffee-ink)]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 1.9, repeat: Infinity }}
              className="flex flex-col items-center gap-2 text-[var(--coffee-muted)]"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.32em]">Scroll</span>
              <ChevronDown className="h-5 w-5" />
            </motion.div>
          </motion.div>
        </section>

        <section className="border-b border-[var(--coffee-line)] bg-[var(--coffee-cream)] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-heading text-3xl leading-[0.96] tracking-[-0.05em] text-[var(--coffee-ink)] sm:text-4xl lg:text-5xl">
                Built for hiring teams and job seekers alike.
              </h2>
              <p className="mt-5 text-base leading-8 text-[var(--coffee-muted)] sm:text-lg">
                CoffeeRMS serves both sides of the hiring equation—empowering companies to hire smarter and candidates to apply faster.
              </p>
            </div>

            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
                className="rounded-[1.5rem] border border-[var(--coffee-line-strong)] bg-[var(--coffee-paper)] p-8 shadow-[0_12px_32px_rgba(39,24,19,0.08)] sm:p-10"
              >
                <div className="inline-flex items-center justify-center rounded-full bg-[var(--coffee-sand)] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--coffee-ink)]">
                  For Companies
                </div>
                <h3 className="mt-6 font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)] sm:text-3xl">
                  Hire where candidates already are
                </h3>
                <p className="mt-4 text-base leading-8 text-[var(--coffee-muted)] sm:text-lg">
                  Publish roles directly into ChatGPT conversations. Capture structured applications, run AI-powered screening, and move qualified candidates into your hiring pipeline—all without forcing them into a clunky ATS.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="rounded-[1.5rem] border border-[var(--coffee-line-strong)] bg-[var(--coffee-paper)] p-8 shadow-[0_12px_32px_rgba(39,24,19,0.08)] sm:p-10"
              >
                <div className="inline-flex items-center justify-center rounded-full bg-[var(--coffee-clay)]/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--coffee-ink)]">
                  For Candidates
                </div>
                <h3 className="mt-6 font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)] sm:text-3xl">
                  Apply from the conversation itself
                </h3>
                <p className="mt-4 text-base leading-8 text-[var(--coffee-muted)] sm:text-lg">
                  Describe the role you want in plain language. Get matched with relevant opportunities, submit your application, and complete screening—all inside the same ChatGPT chat. No more jumping between tabs or filling out endless forms.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="story" className="border-b border-[var(--coffee-line)] bg-[var(--coffee-paper)] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="max-w-3xl">
              <h2 className="font-heading text-4xl leading-[0.96] tracking-[-0.05em] text-[var(--coffee-ink)] sm:text-5xl lg:text-6xl">
                Candidates are already asking ChatGPT what to do next.
              </h2>
              <p className="mt-6 text-lg leading-8 text-[var(--coffee-muted)] sm:text-xl">
                The opportunity is not a new feature. It is a new behavior. CoffeeRMS is the layer that turns that behavior into hiring outcomes.
              </p>
            </div>

            <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-16">
              <div className="border-t border-[var(--coffee-line)]">
                {journey.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, delay: index * 0.08 }}
                    className="grid gap-6 border-b border-[var(--coffee-line)] py-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 lg:py-12"
                  >
                    <div className="font-heading text-5xl leading-none tracking-[-0.06em] text-[var(--coffee-clay)] sm:text-6xl lg:text-7xl">
                      {item.label}
                    </div>
                    <div>
                      <h3 className="max-w-3xl font-heading text-2xl leading-[1] tracking-[-0.04em] text-[var(--coffee-ink)] sm:text-3xl lg:text-4xl">
                        {item.title}
                      </h3>
                      <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--coffee-muted)] sm:text-lg">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mx-auto w-full max-w-[340px] rounded-[2.75rem] border border-[color:rgba(255,255,255,0.38)] bg-[color:rgba(255,250,245,0.34)] p-3 shadow-[0_28px_70px_rgba(39,24,19,0.16)] backdrop-blur-xl lg:sticky lg:top-28">
                <div className="overflow-hidden rounded-[2.2rem] border border-[var(--coffee-line-strong)] bg-[color:rgba(255,255,255,0.18)]">
                  <video
                    src="/videos/launch-demo.mp4"
                    controls
                    autoPlay
                    loop
                    playsInline
                    muted
                    preload="metadata"
                    className="block w-full object-cover"
                    onLoadedMetadata={(event) => {
                      event.currentTarget.playbackRate = 1.75;
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="system" className="border-b border-[var(--coffee-line)] bg-[var(--coffee-cream)] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="max-w-3xl">
              <h2 className="font-heading text-4xl leading-[0.96] tracking-[-0.05em] text-[var(--coffee-ink)] sm:text-5xl lg:text-6xl">
                CoffeeRMS turns the conversation into a hiring system.
              </h2>
              <p className="mt-6 text-lg leading-8 text-[var(--coffee-muted)] sm:text-xl">
                The front end feels like ChatGPT. The operational depth underneath is pure CoffeeRMS.
              </p>
            </div>

            <div className="mt-16 grid border-y border-[var(--coffee-line)] lg:grid-cols-3 lg:divide-x lg:divide-[var(--coffee-line)]">
              {system.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className="border-b border-[var(--coffee-line)] px-0 py-10 last:border-b-0 lg:border-b-0 lg:px-10 lg:py-12"
                >
                  <div className="font-heading text-6xl leading-none tracking-[-0.06em] text-[var(--coffee-clay)] sm:text-7xl">
                    {item.number}
                  </div>
                  <h3 className="mt-5 max-w-sm font-heading text-2xl leading-[1] tracking-[-0.04em] text-[var(--coffee-ink)] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-base leading-8 text-[var(--coffee-muted)] sm:text-lg">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="control" className="border-b border-[var(--coffee-line)] bg-[var(--coffee-paper)] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="max-w-3xl">
              <h2 className="font-heading text-4xl leading-[0.96] tracking-[-0.05em] text-[var(--coffee-ink)] sm:text-5xl lg:text-6xl">
                Built for teams that still need proof, judgment, and control.
              </h2>
              <p className="mt-6 text-lg leading-8 text-[var(--coffee-muted)] sm:text-xl">
                ChatGPT becomes the candidate surface. CoffeeRMS remains the system your recruiters can trust.
              </p>
            </div>

            <div className="mt-16 grid gap-12 lg:grid-cols-3 lg:gap-10">
              {control.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className="border-t border-[var(--coffee-line)] pt-6"
                >
                  <h3 className="font-heading text-2xl leading-[1] tracking-[-0.04em] text-[var(--coffee-ink)] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-base leading-8 text-[var(--coffee-muted)] sm:text-lg">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="copilot" className="relative overflow-hidden border-b border-[var(--coffee-line)] bg-[linear-gradient(180deg,var(--coffee-shell)_0%,var(--coffee-cream)_38%,#f1e6da_100%)] py-24 sm:py-32">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,rgba(221,141,91,0.12),transparent_62%)]" />
          <div className="pointer-events-none absolute left-[-8%] top-40 h-64 w-64 rounded-full bg-[rgba(255,255,255,0.32)] blur-3xl" />
          <div className="pointer-events-none absolute bottom-16 right-[-6%] h-72 w-72 rounded-full bg-[rgba(184,107,47,0.08)] blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center rounded-full bg-[var(--coffee-paper)] px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-[var(--coffee-muted)] shadow-[0_8px_24px_rgba(39,24,19,0.06)]">
                CoffeeRMS platform showcase
              </span>
              <h2 className="mt-6 font-heading text-4xl leading-[0.96] tracking-[-0.05em] text-[var(--coffee-ink)] sm:text-5xl lg:text-6xl">
                A recruiter copilot that feels native to the rest of CoffeeRMS.
              </h2>
              <p className="mt-6 text-lg leading-8 text-[var(--coffee-muted)] sm:text-xl">
                Show the recruiter co-pilot, candidate system, and AI interviewer as connected pillars from research to screening.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--coffee-line-strong)] bg-[var(--coffee-paper)] px-4 py-2 text-sm font-medium text-[var(--coffee-ink)] shadow-[0_10px_24px_rgba(39,24,19,0.05)]">
                <MessageSquareText className="h-4 w-4 text-[var(--coffee-accent)]" />
                Recruiter Co-pilot
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--coffee-line-strong)] bg-[var(--coffee-paper)] px-4 py-2 text-sm font-medium text-[var(--coffee-ink)] shadow-[0_10px_24px_rgba(39,24,19,0.05)]">
                <Search className="h-4 w-4 text-[var(--coffee-accent)]" />
                Candidates + ATS
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--coffee-line-strong)] bg-[var(--coffee-paper)] px-4 py-2 text-sm font-medium text-[var(--coffee-ink)] shadow-[0_10px_24px_rgba(39,24,19,0.05)]">
                <Workflow className="h-4 w-4 text-[var(--coffee-accent)]" />
                AI Interviewer
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--coffee-line-strong)] bg-[var(--coffee-paper)] px-4 py-2 text-sm font-medium text-[var(--coffee-ink)] shadow-[0_10px_24px_rgba(39,24,19,0.05)]">
                <ShieldCheck className="h-4 w-4 text-[var(--coffee-accent)]" />
                Structured evidence
              </span>
            </div>

            <div className="mt-12 space-y-5">
              {platformPillars.map((pillar, index) => {
                const featureCards = getPillarCards(pillar);

                return (
                  <motion.article
                    key={pillar.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-120px' }}
                    transition={{ duration: 0.6, delay: index * 0.06 }}
                    className="overflow-hidden rounded-[2rem] border border-[rgba(184,107,47,0.14)] bg-[linear-gradient(135deg,var(--coffee-paper)_0%,var(--coffee-cream)_56%,#f2e2d2_100%)] shadow-[0_18px_48px_rgba(120,90,60,0.07)]"
                  >
                    <div className="grid gap-0 xl:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] xl:items-center">
                      <div
                        className={`border-b border-[rgba(184,107,47,0.12)] bg-[linear-gradient(180deg,rgba(255,249,242,0.92)_0%,rgba(239,215,193,0.38)_100%)] p-5 sm:p-6 xl:border-b-0 xl:p-7 ${
                          index % 2 === 1 ? 'xl:order-2 xl:border-l' : 'xl:border-r'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="rounded-full bg-[linear-gradient(135deg,var(--coffee-ink)_0%,#4b2d24_100%)] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--coffee-cream)] shadow-[0_8px_20px_rgba(39,24,19,0.14)]">
                            {pillar.badge}
                          </span>
                          <span className="rounded-full border border-[rgba(184,107,47,0.16)] bg-[rgba(255,247,240,0.92)] px-3 py-1 text-[0.72rem] font-medium text-[var(--coffee-copper)] shadow-[0_4px_12px_rgba(184,107,47,0.08)]">
                            {pillar.eyebrow}
                          </span>
                        </div>

                        <h3 className="mt-4 font-heading text-[1.9rem] leading-[1.02] tracking-[-0.04em] text-[var(--coffee-ink)] sm:text-[2.35rem] lg:text-[2.9rem] lg:leading-[1]">
                          {pillar.title}
                        </h3>
                        <p className="mt-3 max-w-[34rem] text-sm leading-7 text-[var(--coffee-muted)] sm:text-base sm:leading-8">
                          {pillar.description}
                        </p>

                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                          {featureCards.map((item, cardIndex) => (
                            <motion.div
                              key={item.title}
                              initial={{ opacity: 0, y: 16 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, margin: '-80px' }}
                              transition={{ duration: 0.45, delay: cardIndex * 0.05 }}
                              className="rounded-[1.35rem] border border-[rgba(184,107,47,0.14)] bg-[linear-gradient(180deg,rgba(255,249,242,0.88)_0%,rgba(247,239,230,0.92)_100%)] p-4 shadow-[0_8px_18px_rgba(184,107,47,0.07)]"
                            >
                              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--coffee-copper)_0%,var(--coffee-clay)_100%)] text-[var(--coffee-paper)] shadow-[0_8px_16px_rgba(184,107,47,0.16)]">
                                <item.icon className="h-4.5 w-4.5" />
                              </div>
                              <p className="mt-3 text-base font-semibold leading-7 text-[var(--coffee-ink)] sm:text-[1.05rem]">
                                {item.title}
                              </p>
                            </motion.div>
                          ))}
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {pillar.chips.map((chip) => (
                            <span
                              key={chip}
                              className="rounded-full border border-[rgba(184,107,47,0.12)] bg-[rgba(255,249,242,0.88)] px-3 py-1.5 text-[0.72rem] font-medium text-[var(--coffee-ink)] shadow-[0_6px_14px_rgba(184,107,47,0.06)]"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className={`relative flex items-center justify-center bg-[linear-gradient(180deg,var(--coffee-cream)_0%,var(--coffee-mist)_100%)] p-3 sm:p-4 lg:p-5 ${index % 2 === 1 ? 'xl:order-1' : ''}`}>
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.46),transparent_52%)]" />

                        {(pillar.key === 'copilot' || pillar.key === 'candidates') && pillar.image && pillar.alt ? (
                          <div className="relative mx-auto w-full max-w-[760px] rounded-[1.7rem] border border-[var(--coffee-line-strong)] bg-[linear-gradient(180deg,var(--coffee-paper)_0%,var(--coffee-cream)_100%)] p-3 shadow-[0_16px_34px_rgba(39,24,19,0.08)] ring-1 ring-white/55">
                            <div className="mb-3 flex items-center justify-between rounded-[1rem] border border-[var(--coffee-line)] bg-[color:rgba(247,239,230,0.8)] px-4 py-2.5">
                              <div className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#ffb8a6]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#ffd38d]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#87d7a1]" />
                              </div>
                              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--coffee-muted)]">
                                {pillar.key === 'copilot' ? 'CoffeeRMS workspace' : 'Candidate review workspace'}
                              </span>
                            </div>
                            <div className="relative overflow-hidden rounded-[1.35rem] border border-[var(--coffee-line-strong)] bg-[var(--coffee-paper)]">
                              <Image
                                src={encodeURI(pillar.image)}
                                alt={pillar.alt}
                                width={2070}
                                height={1422}
                                className="block h-auto w-full bg-[var(--coffee-paper)]"
                              />
                              <div className="pointer-events-none absolute inset-0 bg-[rgba(247,239,230,0.14)] mix-blend-multiply" />
                            </div>

                            {pillar.key === 'copilot' ? (
                              <div className="mt-3 rounded-[1.2rem] border border-[var(--coffee-line)] bg-[rgba(255,249,242,0.9)] p-3 shadow-[0_10px_22px_rgba(39,24,19,0.06)]">
                                <div className="mb-3 flex items-center justify-between px-1">
                                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[var(--coffee-muted)]">
                                    AI tools supported
                                  </span>
                                  <span className="text-[0.68rem] font-medium text-[var(--coffee-muted)]">Works across leading AI apps</span>
                                </div>
                                <div className="flex flex-wrap items-center gap-2.5">
                                  {aiToolSupport.map((tool, toolIndex) => (
                                    <motion.div
                                      key={tool.label}
                                      initial={{ opacity: 0, y: 10 }}
                                      whileInView={{ opacity: 1, y: 0 }}
                                      viewport={{ once: true, margin: '-60px' }}
                                      transition={{ duration: 0.35, delay: toolIndex * 0.06 }}
                                      whileHover={{ y: -2, scale: 1.01 }}
                                      className={`flex h-[54px] w-[54px] items-center justify-center overflow-hidden rounded-[0.95rem] border border-[rgba(39,24,19,0.1)] shadow-[0_8px_18px_rgba(39,24,19,0.08)] ${tool.tileClassName}`}
                                    >
                                      <div className="relative h-[42px] w-[42px] overflow-hidden rounded-[0.7rem]">
                                        <Image
                                          src={encodeURI(tool.image)}
                                          alt={tool.alt}
                                          fill
                                          className="object-contain"
                                          sizes="54px"
                                        />
                                      </div>
                                    </motion.div>
                                  ))}
                                </div>
                              </div>
                            ) : null}

                            {pillar.key === 'candidates' ? (
                              <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
                                <div className="flex flex-wrap gap-2">
                                  {candidateTabs.map((tab, tabIndex) => (
                                    <span
                                      key={tab}
                                      className={`rounded-full px-3 py-1.5 text-[0.72rem] font-medium ${
                                        tabIndex === 1
                                          ? 'border border-[rgba(184,107,47,0.16)] bg-[rgba(255,247,240,0.92)] text-[var(--coffee-copper)]'
                                          : 'border border-[var(--coffee-line)] bg-[rgba(255,249,242,0.72)] text-[var(--coffee-muted)]'
                                      }`}
                                    >
                                      {tab}
                                    </span>
                                  ))}
                                </div>
                                <div className="rounded-[1rem] border border-[rgba(184,107,47,0.14)] bg-[var(--coffee-paper)] px-4 py-2.5 text-right shadow-[0_8px_18px_rgba(184,107,47,0.08)]">
                                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--coffee-muted)]">
                                    Fit score
                                  </p>
                                  <p className="mt-1 text-lg font-semibold text-[var(--coffee-ink)]">{pillar.score}</p>
                                  <p className="text-sm text-[var(--coffee-copper)]">{pillar.outcome}</p>
                                </div>
                              </div>
                            ) : null}
                          </div>
                        ) : (
                          <div className="relative mx-auto w-full max-w-[760px] rounded-[1.7rem] border border-[rgba(184,107,47,0.14)] bg-[linear-gradient(180deg,var(--coffee-paper)_0%,#f4ebe2_100%)] p-4 shadow-[0_16px_34px_rgba(39,24,19,0.08)] ring-1 ring-white/55">
                            <div className="rounded-[1.15rem] border border-[rgba(184,107,47,0.12)] bg-[rgba(255,249,242,0.88)] px-4 py-4">
                              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--coffee-muted)]">
                                First-screening pipeline
                              </p>
                              <h4 className="mt-2 text-lg font-semibold text-[var(--coffee-ink)] sm:text-xl">
                                Pre-screen to AI interview to recruiter review
                              </h4>
                            </div>

                            <div className="relative mt-4 space-y-2.5 before:absolute before:bottom-6 before:left-[1.05rem] before:top-4 before:w-px before:bg-[linear-gradient(180deg,rgba(184,107,47,0.26)_0%,rgba(184,107,47,0.05)_100%)] sm:before:left-[1.1rem]">
                              {interviewFlow.map((step, stepIndex) => (
                                <motion.div
                                  key={step.title}
                                  initial={{ opacity: 0, x: 18 }}
                                  whileInView={{ opacity: 1, x: 0 }}
                                  viewport={{ once: true, margin: '-60px' }}
                                  transition={{ duration: 0.4, delay: stepIndex * 0.08 }}
                                  whileHover={{ x: 4 }}
                                  className="relative grid gap-3 sm:grid-cols-[auto_1fr] sm:items-start"
                                >
                                  <motion.div
                                    animate={{ scale: [1, 1.08, 1] }}
                                    transition={{ duration: 2.2, repeat: Infinity, delay: stepIndex * 0.12 }}
                                    className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--coffee-copper)_0%,var(--coffee-clay)_100%)] text-xs font-semibold text-[var(--coffee-paper)] shadow-[0_10px_18px_rgba(184,107,47,0.18)]"
                                  >
                                    {String(stepIndex + 1).padStart(2, '0')}
                                  </motion.div>
                                  <motion.div
                                    animate={{ opacity: [0.94, 1, 0.94] }}
                                    transition={{ duration: 2.6, repeat: Infinity, delay: stepIndex * 0.1 }}
                                    className="rounded-[1.15rem] border border-[rgba(184,107,47,0.12)] bg-[rgba(255,250,245,0.92)] px-4 py-2.5 shadow-[0_10px_24px_rgba(184,107,47,0.06)]"
                                  >
                                    <p className="text-sm font-semibold text-[var(--coffee-ink)]">{step.title}</p>
                                    <p className="mt-1 text-sm leading-6 text-[var(--coffee-muted)]">{step.detail}</p>
                                  </motion.div>
                                </motion.div>
                              ))}
                            </div>

                            <div className="mt-3 rounded-[1.15rem] border border-[rgba(184,107,47,0.12)] bg-[rgba(255,249,242,0.88)] p-4 shadow-[0_10px_24px_rgba(184,107,47,0.06)]">
                              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--coffee-muted)]">
                                Returned to RMS
                              </p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {pillar.outputs?.map((output) => (
                                  <span
                                    key={output}
                                    className="rounded-full border border-[rgba(184,107,47,0.14)] bg-[var(--coffee-paper)] px-3 py-1.5 text-[0.72rem] font-medium text-[var(--coffee-ink)]"
                                  >
                                    {output}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="cta" className="bg-[var(--coffee-ink)] py-24 sm:py-32">
          <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
            <h2 className="font-heading text-4xl leading-[0.94] tracking-[-0.05em] text-[var(--coffee-cream)] sm:text-5xl lg:text-6xl">
              Launch where candidates already are.
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[var(--coffee-cream)]/72 sm:text-xl">
              Make ChatGPT your new top-of-funnel. Let CoffeeRMS handle the applications, screening logic, interviews, and hiring operations behind it.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="https://app.coffeerms.com/login"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[var(--coffee-cream)] px-8 py-4 text-base font-semibold text-[var(--coffee-ink)] transition-transform duration-300 hover:scale-[1.02]"
              >
                Start with CoffeeRMS
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="https://docs.coffeerms.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-[var(--coffee-cream)]/28 px-8 py-4 text-base font-semibold text-[var(--coffee-cream)] transition-colors hover:bg-[color:rgba(255,250,245,0.08)]"
              >
                Read the docs
              </a>
            </div>
          </div>
        </section>

        <footer className="border-t border-[var(--coffee-line)] bg-[var(--coffee-paper)] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-16">
              <div>
                <div className="font-heading text-3xl tracking-[-0.05em] text-[var(--coffee-ink)]">
                  Coffee<span className="text-[var(--coffee-clay)]">RMS</span>
                </div>
                <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--coffee-muted)] sm:text-base">
                  The operational layer for hiring through ChatGPT. Turn conversations into applications, screening, and hiring momentum.
                </p>
                <div className="mt-6 flex gap-4">
                  <a
                    href="https://twitter.com/coffeerms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--coffee-line-strong)] bg-[var(--coffee-cream)] text-[var(--coffee-ink)] transition-colors hover:bg-[var(--coffee-sand)]"
                    aria-label="Twitter"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href="https://linkedin.com/company/coffeerms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--coffee-line-strong)] bg-[var(--coffee-cream)] text-[var(--coffee-ink)] transition-colors hover:bg-[var(--coffee-sand)]"
                    aria-label="LinkedIn"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                  <a
                    href="https://github.com/coffeerms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--coffee-line-strong)] bg-[var(--coffee-cream)] text-[var(--coffee-ink)] transition-colors hover:bg-[var(--coffee-sand)]"
                    aria-label="GitHub"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--coffee-ink)]">Product</h3>
                <ul className="mt-6 space-y-4">
                  <li>
                    <a href="#story" className="text-sm text-[var(--coffee-muted)] transition-colors hover:text-[var(--coffee-ink)] sm:text-base">
                      Story
                    </a>
                  </li>
                  <li>
                    <a href="#system" className="text-sm text-[var(--coffee-muted)] transition-colors hover:text-[var(--coffee-ink)] sm:text-base">
                      System
                    </a>
                  </li>
                  <li>
                    <a href="#control" className="text-sm text-[var(--coffee-muted)] transition-colors hover:text-[var(--coffee-ink)] sm:text-base">
                      Control
                    </a>
                  </li>
                  <li>
                    <a href="https://docs.coffeerms.com" target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--coffee-muted)] transition-colors hover:text-[var(--coffee-ink)] sm:text-base">
                      Documentation
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--coffee-ink)]">Company</h3>
                <ul className="mt-6 space-y-4">
                  <li>
                    <a href="https://coffeerms.com/about" className="text-sm text-[var(--coffee-muted)] transition-colors hover:text-[var(--coffee-ink)] sm:text-base">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="https://coffeerms.com/blog" className="text-sm text-[var(--coffee-muted)] transition-colors hover:text-[var(--coffee-ink)] sm:text-base">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="https://coffeerms.com/careers" className="text-sm text-[var(--coffee-muted)] transition-colors hover:text-[var(--coffee-ink)] sm:text-base">
                      Careers
                    </a>
                  </li>
                  <li>
                    <a href={walkthroughWhatsappUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--coffee-muted)] transition-colors hover:text-[var(--coffee-ink)] sm:text-base">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--coffee-ink)]">Legal</h3>
                <ul className="mt-6 space-y-4">
                  <li>
                    <a href="https://coffeerms.com/privacy" className="text-sm text-[var(--coffee-muted)] transition-colors hover:text-[var(--coffee-ink)] sm:text-base">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="https://coffeerms.com/terms" className="text-sm text-[var(--coffee-muted)] transition-colors hover:text-[var(--coffee-ink)] sm:text-base">
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <a href="https://coffeerms.com/security" className="text-sm text-[var(--coffee-muted)] transition-colors hover:text-[var(--coffee-ink)] sm:text-base">
                      Security
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-[var(--coffee-line)] pt-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-6 text-[var(--coffee-muted)] sm:max-w-3xl sm:text-sm">
                  <strong>Disclaimer:</strong> CoffeeRMS is not affiliated with, endorsed by, or officially associated with OpenAI or ChatGPT. ChatGPT is a trademark of OpenAI. CoffeeRMS integrates with ChatGPT for usage purposes only to provide conversational hiring solutions.
                </p>
                <div className="text-sm text-[var(--coffee-muted)] sm:text-right">
                  2026 CoffeeRMS. All rights reserved.
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
