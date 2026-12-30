'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Home,
  Layers,
  Layout,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Palette,
  Server,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react';

import AnimatedContent from '@/components/AnimatedContent';
import { motion } from 'motion/react';
import BlurText from '@/components/BlurText';
import BorderGlow from '@/components/BorderGlow';
import FadeContent from '@/components/FadeContent';
import GradientText from '@/components/GradientText';
import PixelCard from '@/components/PixelCard';
import RotatingText from '@/components/RotatingText';
import ShinyText from '@/components/ShinyText';
import SpotlightCard from '@/components/SpotlightCard';
import TrueFocus from '@/components/TrueFocus';
import GlobalMouseGlow from '@/src/components/reactbits/GlobalMouseGlow';
import Magnet from '@/src/components/reactbits/Magnet';
import ReflectiveCardFallback from '@/src/components/reactbits/ReflectiveCard';
import ScrollReveal from '@/src/components/reactbits/ScrollReveal';
import SplashScreen from '@/src/components/reactbits/SplashScreen';
import {
  APPROACH_PHASES,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  ORGANIZATIONS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  UI_TEXT,
} from '@/src/data/portfolioData';

const Lanyard = dynamic(() => import('@/components/Lanyard'), { ssr: false });
const TechText = dynamic(() => import('@/components/TechText'), { ssr: false });
const FallingText = dynamic(() => import('@/components/FallingText'), { ssr: false });
const OfficialReflectiveCard = dynamic(() => import('@/components/ReflectiveCard'), { ssr: false });
const OfficialDock = dynamic(() => import('@/components/Dock'), { ssr: false });
const GooeyNav = dynamic(() => import('@/components/GooeyNav'), { ssr: false });
const Folder = dynamic(() => import('@/components/Folder'), { ssr: false });
const FoldSend = dynamic(() => import('@/components/FoldSend'), { ssr: false });
const FolderFloat = dynamic(() => import('@/components/FolderFloat'), { ssr: false });
const ScrollExpand = dynamic(() => import('@/components/ScrollExpand'), { ssr: false });
const OfficialLogoLoop = dynamic(() => import('@/components/LogoLoop'), { ssr: false });
const ContextMeter = dynamic(() => import('@/components/ContextMeter'), { ssr: false });
const Cubes = dynamic(() => import('@/components/Cubes').then((m) => m.Cubes || m.default), { ssr: false });
const Crosshair = dynamic(() => import('@/components/Crosshair'), { ssr: false });

const ROLE_ROTATIONS = {
  id: ['Full-Stack Web Developer', 'Laravel & React Engineer', 'UI/UX Craftsman'],
  en: ['Full-Stack Web Developer', 'Laravel & React Engineer', 'UI/UX Craftsman'],
  de: ['Full-Stack Webentwickler', 'Laravel & React Entwickler', 'UI/UX-Gestalter'],
};

const LANG_OPTIONS = [
  { code: 'id', label: 'ID' },
  { code: 'en', label: 'EN' },
  { code: 'de', label: 'DE' },
];

function GithubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedinIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function HomePage() {
  const [lang, setLang] = useState('id');
  const [dark, setDark] = useState(true);
  const [showSplash, setShowSplash] = useState(true);
  const [splashReady, setSplashReady] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activePhase, setActivePhase] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const heroRef = useRef(null);

  const t = UI_TEXT[lang];
  const getSkillIcon = (groupKey) => {
    switch (groupKey) {
      case 'frontend':
        return <Layout className="w-3.5 h-3.5 text-sky-400" />;
      case 'backend':
        return <Server className="w-3.5 h-3.5 text-blue-400" />;
      case 'database':
        return <Database className="w-3.5 h-3.5 text-cyan-400" />;
      default:
        return <Palette className="w-3.5 h-3.5 text-indigo-400" />;
    }
  };

  const logoLoopItems = SKILL_GROUPS.flatMap((g) =>
    g.items.map((label) => ({
      node: (
        <span className="inline-flex items-center gap-2 font-mono-code text-xs px-3.5 py-2 rounded-lg border border-[#13203D] bg-[#050A18] text-slate-200 whitespace-nowrap">
          {getSkillIcon(g.key)}
          <span>{label}</span>
        </span>
      ),
      title: label,
    }))
  );

  const navItems = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const dockItems = [
    { label: 'Top', icon: <Home className="w-5 h-5" />, onClick: () => scrollToSection('top') },
    { label: t.nav.about, icon: <GraduationCap className="w-5 h-5" />, onClick: () => scrollToSection('about') },
    { label: t.nav.experience, icon: <Briefcase className="w-5 h-5" />, onClick: () => scrollToSection('experience') },
    {
      label: t.nav.projects,
      icon: <Layers className="w-5 h-5" />,
      badge: PROJECTS.length,
      onClick: () => scrollToSection('projects'),
    },
    { label: t.nav.skills, icon: <Code2 className="w-5 h-5" />, onClick: () => scrollToSection('skills') },
    { label: t.nav.contact, icon: <Mail className="w-5 h-5" />, onClick: () => scrollToSection('contact') },
    {
      label: 'GitHub',
      icon: <GithubIcon className="w-5 h-5" />,
      onClick: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
    },
    {
      label: t.nav.downloadCv,
      icon: <Download className="w-5 h-5" />,
      onClick: () => {
        const a = document.createElement('a');
        a.href = PROFILE.cvUrl;
        a.download = 'CV_Andi_Muhammad_Nugua.pdf';
        a.click();
      },
    },
  ];

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      window.scrollTo(0, 0);
      setSplashReady(true);
    };

    const img = new Image();
    img.src = '/assets/coding-workspace.jpg';
    const minTimer = setTimeout(() => {
      if (img.complete) finish();
    }, 1500);
    img.onload = () => {
      setTimeout(finish, 900);
    };
    const maxTimer = setTimeout(finish, 2400);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.lang = lang;
  }, [dark, lang]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects =
    projectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-[#02050E] dark:text-slate-100">
      <SplashScreen
        visible={showSplash}
        ready={splashReady}
        logoUrl={PROFILE.logoUrl}
        brand={PROFILE.brand}
        lang={lang}
        onEnter={() => {
          window.scrollTo(0, 0);
          setShowSplash(false);
        }}
      />

      {/* Global Full-Page Mouse Silhouette Glow */}
      <GlobalMouseGlow />

      {/* ================= NAVBAR WITH GOOEY NAV (FADE DOWN) ================= */}
      <motion.header
        initial={{ opacity: 0, y: -40 }}
        animate={showSplash ? { opacity: 0, y: -40 } : { opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 inset-x-0 z-40 border-b border-slate-200 dark:border-[#13203D] bg-white/90 dark:bg-[#02050E]/90 backdrop-blur-md"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 font-display font-bold text-lg tracking-tight shrink-0">
            <img src={PROFILE.logoUrl} alt={`${PROFILE.brand} logo`} className="w-8 h-8 rounded-md object-contain" />
            <span>
              {PROFILE.brand}
              <span className="text-sky-600 dark:text-sky-400">.dev</span>
            </span>
          </a>

          <div className="hidden lg:flex items-center justify-center">
            <GooeyNav
              items={navItems}
              theme={dark ? 'dark' : 'light'}
              size="sm"
              pillColor={dark ? '#38bdf8' : '#0284c7'}
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              className="flex items-center rounded-lg border border-slate-200 dark:border-[#13203D] bg-slate-100 dark:bg-[#050A18] p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    lang === opt.code
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg border border-slate-200 dark:border-[#13203D] text-slate-600 dark:text-slate-300 hover:border-sky-500/50 transition-colors cursor-pointer"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <BorderGlow
              backgroundColor={dark ? '#050A18' : '#ffffff'}
              glowColor="205 90 60"
              colors={['#38bdf8', '#2563eb', '#1d4ed8']}
              borderRadius={10}
              glowRadius={18}
              className="hidden sm:block"
            >
              <a
                href={PROFILE.cvUrl}
                download="CV_Andi_Muhammad_Nugua.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-900 dark:text-white"
              >
                <Download className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
                <span>{t.nav.downloadCv}</span>
              </a>
            </BorderGlow>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-[#13203D] text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Sidebar Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-[#13203D] bg-white dark:bg-[#02050E] px-4 py-4 space-y-2 text-sm font-medium">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#080F24]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.cvUrl}
              download="CV_Andi_Muhammad_Nugua.pdf"
              className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-blue-600 text-white font-semibold"
            >
              <Download className="w-4 h-4" />
              <span>{t.nav.downloadCv}</span>
            </a>
          </div>
        )}
      </motion.header>

      <main id="top" className="relative z-10 pb-20 pl-14 md:pl-0">
        {/* ================= SCROLL EXPAND + HERO OVERLAY ================= */}
        <FadeContent
          key={showSplash ? 'splash-locked' : 'splash-entered'}
          trigger="mount"
          blur
          duration={1.5}
          ease="power3.out"
          initialOpacity={0}
          className="border-b border-slate-200 dark:border-[#13203D] bg-[#02050E]"
        >
          <ScrollExpand
            src="/assets/coding-workspace.jpg"
            alt="Developer Coding Workspace"
            title="Built to Scale"
            scrollHint={lang === 'id' ? 'Scroll untuk menjelajah' : lang === 'de' ? 'Scrollen zum Entdecken' : 'Scroll to explore'}
            useWindowScroll
            startWidth={56}
            startHeight={52}
            startRadius={24}
            endRadius={0}
            scrollDistance={1.15}
            holdDistance={0.9}
            overlayScrim={0.78}
          >
            <div
              ref={heroRef}
              className="relative w-full max-w-6xl mx-auto px-2 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
            >
              <Crosshair
                containerRef={heroRef}
                color="#38bdf8"
                opacity={0.7}
                showCoordinates
                targetEffect="lock"
                targetSelector="a, button, h1, [data-crosshair-target]"
                clickPulse
              />
              <div className="lg:col-span-7 space-y-3.5 sm:space-y-4 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-sky-400/35 bg-[#02050E]/70 backdrop-blur-sm text-sky-300 text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                  <ShinyText text={t.hero.badge} speed={3} />
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2.5 text-sm sm:text-base font-medium text-slate-300">
                    <span>
                      {t.hero.greeting}{' '}
                      <GradientText
                        colors={['#f8fafc', '#38bdf8', '#2563eb', '#f8fafc']}
                        animationSpeed={5}
                        className="font-bold inline-block"
                      >
                        {PROFILE.name}
                      </GradientText>
                    </span>
                    <RotatingText
                      texts={ROLE_ROTATIONS[lang]}
                      mainClassName="w-[220px] sm:w-[248px] justify-center text-center shrink-0 px-3 py-1 bg-blue-600 text-white rounded-md font-semibold text-xs sm:text-sm leading-normal overflow-hidden"
                      staggerDuration={0.04}
                      rotationInterval={2800}
                      splitBy="words"
                      transition={{ type: 'spring', damping: 28, stiffness: 260 }}
                    />
                  </div>
                  <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                    <BlurText
                      key={`${lang}-hero-headline`}
                      text={t.hero.headline}
                      delay={70}
                      animateBy="words"
                      direction="bottom"
                    />
                  </h1>
                </div>

                <p className="max-w-prose text-sm sm:text-base text-slate-200 leading-relaxed">
                  {t.hero.summary}
                </p>

                {/* CTA Buttons with BorderGlow */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Magnet>
                    <BorderGlow
                      backgroundColor="#1d4ed8"
                      glowColor="205 95 65"
                      colors={['#38bdf8', '#60a5fa', '#2563eb']}
                      borderRadius={10}
                      glowRadius={22}
                    >
                      <a
                        href="#projects"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-white text-sm font-semibold"
                      >
                        <span>{t.hero.ctaProjects}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </BorderGlow>
                  </Magnet>

                  <BorderGlow
                    backgroundColor="#050A18"
                    glowColor="205 90 60"
                    colors={['#38bdf8', '#2563eb', '#1e40af']}
                    borderRadius={10}
                    glowRadius={20}
                  >
                    <FoldSend
                      label={t.hero.ctaCv}
                      pendingLabel={lang === 'id' ? 'Menyiapkan...' : lang === 'de' ? 'Wird geladen...' : 'Preparing...'}
                      successLabel={lang === 'id' ? 'Terunduh!' : lang === 'de' ? 'Geladen!' : 'Downloaded!'}
                      background="#050A18"
                      color="#f8fafc"
                      successColor="#38bdf8"
                      width={184}
                      height={42}
                      radius={10}
                      onSend={async () => {
                        const a = document.createElement('a');
                        a.href = PROFILE.cvUrl;
                        a.download = 'CV_Andi_Muhammad_Nugua.pdf';
                        a.click();
                      }}
                    />
                  </BorderGlow>

                  <BorderGlow
                    backgroundColor="#050A18"
                    glowColor="205 90 60"
                    colors={['#38bdf8', '#2563eb', '#1e40af']}
                    borderRadius={10}
                    glowRadius={18}
                  >
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-200"
                    >
                      <span>{t.hero.ctaContact}</span>
                    </a>
                  </BorderGlow>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs sm:text-sm text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-sky-400" />
                    {PROFILE.location}
                  </span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>{PROFILE.githubHandle}</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>{PROFILE.linkedinHandle}</span>
                  </a>
                </div>
              </div>

              {/* Hero Official ReactBits ReflectiveCard with IMG_4555.JPG */}
              <div className="lg:col-span-5 hidden sm:flex flex-col items-center max-w-full">
                <div data-crosshair-target className="w-full max-w-[270px] flex justify-center">
                  <OfficialReflectiveCard
                    webcam={false}
                    theme="dark"
                    tint="#dbeafe"
                    metalness={0.85}
                    roughness={0.3}
                    blurStrength={6}
                    shine={1}
                    glare={0.5}
                    bevel={3}
                    width={270}
                    height={355}
                    radius={20}
                  >
                    <div className="flex flex-col justify-between h-full w-full">
                      <div className="flex items-center justify-between text-[11px] font-mono-code">
                        <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-400/30 font-semibold">
                          DEV PASS
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sky-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                          ACTIVE
                        </span>
                      </div>

                      <div className="mx-auto w-36 h-44 rounded-xl overflow-hidden border border-white/20 shadow-lg my-1">
                        <img
                          src={PROFILE.avatarUrl}
                          alt={PROFILE.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>

                      <div className="text-center">
                        <h3 className="font-display font-bold text-base tracking-tight text-white">
                          {PROFILE.name}
                        </h3>
                        <p className="text-xs text-sky-400 font-medium mt-0.5">
                          {t.hero.role}
                        </p>
                        <p className="text-[11px] text-slate-300 mt-0.5">{PROFILE.location}</p>
                      </div>

                      <div className="flex items-center justify-between pt-2 mt-1 border-t border-white/15 text-[11px] font-mono-code text-slate-300">
                        <span>@{PROFILE.githubHandle}</span>
                        <span>TELKOM UNIV</span>
                      </div>
                    </div>
                  </OfficialReflectiveCard>
                </div>
              </div>
            </div>
          </ScrollExpand>
        </FadeContent>

        {/* ================= OFFICIAL REACTBITS LOGO LOOP ================= */}
        <section className="border-b border-slate-200 dark:border-[#13203D] bg-white/50 dark:bg-[#050A18]/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
            <OfficialLogoLoop
              logos={logoLoopItems}
              speed={75}
              direction="left"
              gap={14}
              pauseOnHover
              fadeOut
              fadeOutColor={dark ? '#02050E' : '#f8fafc'}
            />
          </div>
        </section>

        {/* ================= INTERACTIVE TECH TEXT SHOWCASE ================= */}
        <section className="border-b border-slate-200 dark:border-[#13203D]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
            <div className="w-full h-[88px] sm:h-[130px] md:h-[165px] relative">
              <TechText
                text="NUGUA.DEV"
                fontWeight={700}
                fontSize={100}
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={15}
                intro="none"
                clickKick
                guides={false}
                letterSpacing={-0.04}
                color={dark ? '#e2e8f0' : '#0f172a'}
                accentColor="#38bdf8"
              />
            </div>
          </div>
        </section>

        {/* ================= ABOUT & EDUCATION ================= */}
        <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <ScrollReveal>
            <div className="mb-10">
              <TrueFocus
                sentence={t.about.heading}
                blurAmount={3}
                borderColor="#38bdf8"
                highlightColor="#38bdf8"
                animationDuration={0.45}
                pauseBetweenAnimations={1.5}
              />
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
                {t.about.sub}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <AnimatedContent distance={32} duration={0.65} once={false} className="lg:col-span-7">
              <ReflectiveCardFallback className="h-full p-6 sm:p-8 !bg-[#050A18] !border-[#13203D]">
                <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-prose">
                  <p>{t.about.bio1}</p>
                  <p>{t.about.bio2}</p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-[#13203D]">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 flex items-center gap-2 mb-4">
                    <GraduationCap className="w-4 h-4" />
                    <span>{t.about.eduHeading}</span>
                  </h3>
                  <div className="space-y-4">
                    {EDUCATION.map((edu) => (
                      <div key={edu.institution} className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base">
                            {edu.degree[lang]}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                            {edu.institution} &bull; {edu.location}
                          </p>
                        </div>
                        <span className="font-mono-code text-xs text-sky-700 dark:text-sky-300 shrink-0">
                          {lang === 'id' ? edu.period : lang === 'en' ? edu.periodEn : edu.periodDe}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </ReflectiveCardFallback>
              </AnimatedContent>

              <AnimatedContent distance={32} duration={0.65} delay={0.1} once={false} className="lg:col-span-5">
              <ReflectiveCardFallback className="h-full p-6 sm:p-8 !bg-[#050A18] !border-[#13203D]">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 flex items-center gap-2 mb-3">
                      <Award className="w-4 h-4" />
                      <span>{t.about.certsLabel}</span>
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                      {CERTIFICATIONS.map((cert, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <span>{cert[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-slate-200 dark:border-[#13203D]">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 flex items-center gap-2 mb-3">
                      <Users className="w-4 h-4" />
                      <span>{t.about.orgLabel}</span>
                    </h3>
                    <div className="space-y-3">
                      {ORGANIZATIONS.map((org) => (
                        <div key={org.name}>
                          <p className="font-semibold text-sm text-slate-900 dark:text-white">{org.name}</p>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                            {org.desc[lang]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ReflectiveCardFallback>
              </AnimatedContent>
            </div>
          </ScrollReveal>
        </section>

        {/* ================= MY APPROACH / SINGLE FOLDER WITH 3 PHASE PAPERS ================= */}
        <section className="border-b border-slate-200 dark:border-[#13203D] bg-white/50 dark:bg-[#050A18]/50">
          <ScrollReveal className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
            <div className="text-center mb-12 sm:mb-14">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center justify-center gap-2.5">
                <Sparkles className="w-6 h-6 text-sky-500 dark:text-sky-400" />
                <span>{t.approach.heading}</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1">
                {t.approach.sub}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 flex flex-col items-center justify-center pt-12 pb-6 min-h-[260px]">
                <Folder
                  items={APPROACH_PHASES.map((p) => ({
                    title: `${p.phase}: ${p.title[lang]}`,
                  }))}
                  label="My Approach"
                  color="#1d4ed8"
                  size={1.05}
                  openOn="click"
                  defaultOpen
                  onItemClick={(_, idx) => setActivePhase(idx)}
                  theme={dark ? 'dark' : 'light'}
                />
              </div>

              <div className="lg:col-span-7 w-full space-y-4">
                <div className="flex flex-wrap gap-2">
                  {APPROACH_PHASES.map((item, idx) => (
                    <BorderGlow
                      key={item.phase}
                      backgroundColor={activePhase === idx ? '#1d4ed8' : dark ? '#050A18' : '#ffffff'}
                      glowColor="205 90 60"
                      colors={['#38bdf8', '#2563eb', '#1e40af']}
                      borderRadius={8}
                      glowRadius={16}
                    >
                      <button
                        type="button"
                        onClick={() => setActivePhase(idx)}
                        className={`px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                          activePhase === idx ? 'text-white' : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {item.phase}
                      </button>
                    </BorderGlow>
                  ))}
                </div>

                <PixelCard
                  colors={['#38bdf8', '#2563eb', '#93c5fd']}
                  glowColor="#38bdf8"
                  shape="square"
                  origin="center"
                  gap={5}
                  pixelSize={2}
                  speed={35}
                  spotlight={0.5}
                  glow={0.5}
                  opacity={0.35}
                  trigger="hover"
                  clickPulse
                  theme={dark ? 'dark' : 'light'}
                  className="w-full min-h-[200px]"
                >
                  <div className="p-6 sm:p-8 flex flex-col justify-between h-full w-full">
                    <div>
                      <span className="font-mono-code text-xs px-3 py-1 rounded-full border border-sky-400/40 bg-sky-500/10 text-sky-600 dark:text-sky-300 font-semibold">
                        {APPROACH_PHASES[activePhase].phase}
                      </span>
                      <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mt-4 mb-2">
                        {APPROACH_PHASES[activePhase].title[lang]}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-prose">
                        {APPROACH_PHASES[activePhase].desc[lang]}
                      </p>
                    </div>
                  </div>
                </PixelCard>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ================= EXPERIENCE SECTION ================= */}
        <section id="experience" className="border-b border-slate-200 dark:border-[#13203D]">
          <ScrollReveal className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5">
                <Briefcase className="w-6 h-6 text-sky-500 dark:text-sky-400" />
                <span>{t.experience.heading}</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1">
                {t.experience.sub}
              </p>
            </div>

            <div className="space-y-5">
              {EXPERIENCES.map((exp, idx) => (
                <AnimatedContent key={idx} distance={36} duration={0.6} delay={idx * 0.1} once={false}>
                  <SpotlightCard
                    theme={dark ? 'dark' : 'light'}
                    spotlightColor={dark ? '#38bdf8' : '#0284c7'}
                    intensity={0.14}
                    spotlightSize={260}
                    borderGlow={0.65}
                    className="p-6 rounded-xl"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                      <div>
                        <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                          {exp.role[lang]}
                        </h3>
                        <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
                          {exp.company}
                        </p>
                      </div>
                      <span className="font-mono-code text-xs px-2.5 py-1 rounded-md border border-slate-200 dark:border-[#13203D] bg-slate-100 dark:bg-[#050A18] text-slate-700 dark:text-slate-300 self-start">
                        {exp.period[lang]}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside max-w-prose">
                      {exp.points[lang].map((point, pIdx) => (
                        <li key={pIdx}>{point}</li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </AnimatedContent>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* ================= PROJECTS SECTION (Official ReactBits PixelCard) ================= */}
        <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5">
                  <Layers className="w-6 h-6 text-sky-500 dark:text-sky-400" />
                  <span>{t.projects.heading}</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
                  {t.projects.sub}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  ['all', t.projects.filterAll],
                  ['fullstack', t.projects.filterFullstack],
                  ['frontend', t.projects.filterFrontend],
                  ['other', t.projects.filterOther],
                ].map(([key, label]) => (
                  <BorderGlow
                    key={key}
                    backgroundColor={projectFilter === key ? '#1d4ed8' : dark ? '#050A18' : '#ffffff'}
                    glowColor="205 90 60"
                    colors={['#38bdf8', '#2563eb', '#1e40af']}
                    borderRadius={8}
                    glowRadius={16}
                  >
                    <button
                      type="button"
                      onClick={() => setProjectFilter(key)}
                      className={`px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                        projectFilter === key
                          ? 'text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {label}
                    </button>
                  </BorderGlow>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProjects.map((project, idx) => (
                <AnimatedContent key={project.id} distance={30} duration={0.55} delay={idx * 0.06} once={false}>
                  <PixelCard
                    colors={dark ? ['#f8fafc', '#38bdf8', '#2563eb'] : ['#1e3a8a', '#0284c7', '#475569']}
                    glowColor={dark ? '#38bdf8' : '#0284c7'}
                    shape="square"
                    origin="center"
                    gap={5}
                    pixelSize={2}
                    speed={35}
                    revealDuration={600}
                    spotlight={0.5}
                    glow={0.5}
                    opacity={0.35}
                    fade={0.7}
                    trigger="hover"
                    radius={20}
                    clickPulse
                    theme={dark ? 'dark' : 'light'}
                    className="w-full h-full min-h-[300px]"
                  >
                    <div className="p-6 flex flex-col justify-between h-full w-full">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="font-mono-code text-xs text-sky-700 dark:text-sky-400">
                            {project.year}
                          </span>
                          <span className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-[#050A18] text-slate-600 dark:text-slate-300 uppercase">
                            {project.category}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">
                          {project.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                          {project.summary[lang]}
                        </p>
                      </div>

                      <div>
                        <div className="mb-4">
                          <ContextMeter
                            items={project.breakdown}
                            limit={100}
                            title={lang === 'id' ? 'Komposisi Bahasa' : lang === 'de' ? 'Sprachverteilung' : 'Language Stack'}
                            showRemaining={false}
                            width="100%"
                            radius={14}
                            surfaceColor={dark ? '#050A18' : '#f1f5f9'}
                            color={dark ? '#f8fafc' : '#0f172a'}
                          />
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-code text-[11px] px-2 py-0.5 rounded-md border border-slate-200 dark:border-[#13203D] bg-slate-50/90 dark:bg-[#050A18]/90 text-slate-700 dark:text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-[#13203D]">
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                          >
                            <GithubIcon className="w-3.5 h-3.5" />
                            <span>{t.projects.viewRepo}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                          >
                            {t.projects.viewDetail} &rarr;
                          </button>
                        </div>
                      </div>
                    </div>
                  </PixelCard>
                </AnimatedContent>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* ================= SKILLS SECTION (Official FolderFloat + FallingText) ================= */}
        <section id="skills" className="border-y border-slate-200 dark:border-[#13203D] bg-white/60 dark:bg-[#050A18]/60">
          <ScrollReveal className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5">
                <Code2 className="w-6 h-6 text-sky-500 dark:text-sky-400" />
                <span>{t.skills.heading}</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1">
                {t.skills.sub}
              </p>
            </div>

            {/* 4 FolderFloat Skill Folders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-8 mb-8 place-items-center">
              {SKILL_GROUPS.map((group) => (
                <div key={group.key} className="pt-12 pb-4 flex flex-col items-center">
                  <FolderFloat
                    items={group.items.map((item) => ({ label: item }))}
                    label={t.skills.groups[group.key]}
                    sublabel={`${group.items.length} skills`}
                    trigger="hover"
                    folderColor={dark ? '#080F24' : '#1e3a8a'}
                    frontColor={dark ? '#101D3D' : '#1d4ed8'}
                    itemColor={dark ? '#0F172A' : '#ffffff'}
                    itemTextColor={dark ? '#e2e8f0' : '#0f172a'}
                    labelColor="#f8fafc"
                    width={215}
                    height={152}
                    spread={190}
                    lift={30}
                  />
                </div>
              ))}
            </div>

            {/* Interactive FallingText Playground */}
            <div className="rounded-xl border border-slate-200 dark:border-[#13203D] bg-white/80 dark:bg-[#02050E] p-4 h-[170px] relative overflow-hidden">
              <FallingText
                text="React Next.js Tailwind Laravel PHP MySQL Python Swift Git"
                highlightWords={['React', 'Next.js', 'Laravel', 'Tailwind']}
                trigger="hover"
                variant="tile"
                split="words"
                gravity={0.85}
                bounciness={0.35}
                theme={dark ? 'dark' : 'light'}
                fontSize="1rem"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* ================= CONTACT SECTION (Cubes Background + Form Left + Lanyard Right) ================= */}
        <section id="contact" className="relative overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 z-0 opacity-75">
            <Cubes
              gridSize={10}
              maxAngle={45}
              radius={3}
              faceColor={dark ? '#050A18' : '#e2e8f0'}
              edgeColor={dark ? '#1d4ed8' : '#64748b'}
              rippleColor="#38bdf8"
              autoAnimate
              rippleOnClick
            />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20 pointer-events-none">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <ScrollReveal className="lg:col-span-7 pt-16 sm:pt-20 pointer-events-auto">
                <AnimatedContent distance={36} duration={0.65} once={false}>
                <SpotlightCard
                  theme={dark ? 'dark' : 'light'}
                  spotlightColor={dark ? '#38bdf8' : '#0284c7'}
                  intensity={0.16}
                  spotlightSize={280}
                  borderGlow={0.7}
                  className="p-6 sm:p-10 rounded-2xl"
                >
                  <div className="mb-6">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {t.contact.heading}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5">
                      {t.contact.sub}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 mb-8">
                    <BorderGlow
                      backgroundColor={dark ? '#02050E' : '#f8fafc'}
                      glowColor="205 90 60"
                      colors={['#38bdf8', '#2563eb', '#1e40af']}
                      borderRadius={10}
                      glowRadius={18}
                    >
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
                      >
                        {copiedEmail ? (
                          <Check className="w-4 h-4 text-sky-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-sky-500 dark:text-sky-400" />
                        )}
                        <span>{copiedEmail ? t.contact.copied : PROFILE.email}</span>
                      </button>
                    </BorderGlow>

                    <BorderGlow
                      backgroundColor="#1d4ed8"
                      glowColor="205 95 65"
                      colors={['#38bdf8', '#60a5fa', '#2563eb']}
                      borderRadius={10}
                      glowRadius={20}
                    >
                      <a
                        href={PROFILE.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-white text-xs sm:text-sm font-semibold"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{t.contact.chatWa} ({PROFILE.whatsapp})</span>
                      </a>
                    </BorderGlow>
                  </div>

                  <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          {t.contact.formName}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-[#13203D] bg-white dark:bg-[#02050E] text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          {t.contact.formEmail}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-[#13203D] bg-white dark:bg-[#02050E] text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        {t.contact.formMessage}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-[#13203D] bg-white dark:bg-[#02050E] text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
                      />
                    </div>

                    <div className="pt-1">
                      <FoldSend
                        label={t.contact.formSend}
                        pendingLabel={lang === 'id' ? 'Mengirim...' : lang === 'de' ? 'Wird gesendet...' : 'Sending...'}
                        successLabel={lang === 'id' ? 'Terkirim!' : lang === 'de' ? 'Gesendet!' : 'Sent!'}
                        retryLabel={lang === 'id' ? 'Lengkapi form dulu' : lang === 'de' ? 'Formular ausfüllen' : 'Fill form first'}
                        background="#1d4ed8"
                        color="#ffffff"
                        successColor="#38bdf8"
                        width={220}
                        height={46}
                        radius={10}
                        onSend={async () => {
                          if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
                            throw new Error('Incomplete form');
                          }
                          const text = encodeURIComponent(
                            `Halo ${PROFILE.brand}, saya ${formState.name} (${formState.email}).\n\n${formState.message}`
                          );
                          window.open(`${PROFILE.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');
                        }}
                      />
                    </div>
                  </form>
                </SpotlightCard>
                </AnimatedContent>
              </ScrollReveal>

              {/* Lanyard on RIGHT side, strap anchored flush to top of section */}
              <div className="lg:col-span-5 flex flex-col items-center pointer-events-auto">
                <div className="w-full h-[420px] sm:h-[500px] lg:h-[580px]">
                  <Lanyard
                    frontImage={PROFILE.avatarUrl}
                    backImage="/assets/lanyard-back.svg"
                    imageFit="cover"
                    cardColor="#ffffff"
                    orientation="portrait"
                    finish="glossy"
                    cornerRadius={0.3}
                    size={0.58}
                    anchor="center"
                    strapLength={0.85}
                    strapColor="#050A18"
                    strapWidth={0.65}
                    metal="silver"
                    gravity={0.9}
                    damping={0.78}
                    elasticity={0.35}
                    breeze={0.22}
                    interactive
                    intro={false}
                  />
                </div>
                <p className="text-[11px] font-mono-code text-slate-500 dark:text-slate-400 mt-3">
                  {t.hero.lanyardHint}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="relative z-10 border-t border-slate-200 dark:border-[#13203D] py-8 pl-14 md:pl-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}. {t.footer.rights}{' '}
            <span className="hidden sm:inline">&bull; Next.js &amp; React Bits</span>
          </p>
          <div className="flex items-center gap-4">
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-sky-400 transition-colors">
              <GithubIcon className="w-4 h-4" />
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-sky-400 transition-colors">
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="hover:text-sky-400 transition-colors">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>

      {/* ================= DESKTOP BOTTOM DOCK (FADE UP) ================= */}
      <motion.div
        initial={{ opacity: 0, y: 44 }}
        animate={showSplash ? { opacity: 0, y: 44 } : { opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 bottom-4 z-40 hidden md:flex justify-center pointer-events-none"
      >
        <OfficialDock
          items={dockItems}
          side="bottom"
          theme={dark ? 'dark' : 'light'}
          accentColor="#38bdf8"
          badgeColor="#2563eb"
          panelHeight={68}
          baseItemSize={50}
          magnification={76}
          gap={10}
          distance={180}
          spring={{ mass: 0.1, stiffness: 150, damping: 14 }}
          className="pointer-events-auto"
        />
      </motion.div>

      {/* ================= MOBILE LEFT VERTICAL DOCK (FADE IN FROM LEFT) ================= */}
      <motion.div
        initial={{ opacity: 0, x: -36 }}
        animate={showSplash ? { opacity: 0, x: -36 } : { opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-y-0 left-2 z-40 flex md:hidden items-center pointer-events-none"
      >
        <OfficialDock
          items={dockItems}
          side="left"
          theme={dark ? 'dark' : 'light'}
          accentColor="#38bdf8"
          badgeColor="#2563eb"
          panelHeight={46}
          baseItemSize={34}
          magnification={46}
          gap={6}
          distance={120}
          spring={{ mass: 0.1, stiffness: 150, damping: 14 }}
          className="pointer-events-auto"
        />
      </motion.div>

      {/* ================= PROJECT DETAIL MODAL ================= */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-[#13203D] bg-white dark:bg-[#050A18] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="font-mono-code text-xs text-sky-600 dark:text-sky-400">
                  {selectedProject.year} &bull; {selectedProject.category.toUpperCase()}
                </span>
                <h3 id="modal-project-title" className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={t.projects.close}
                className="p-2 rounded-lg border border-slate-200 dark:border-[#13203D] text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
              {selectedProject.summary[lang]}
            </p>

            <div className="mb-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                {t.projects.modalHighlights}
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                {selectedProject.highlights[lang].map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                {t.projects.modalStack}
              </h4>
              <div className="mb-4">
                <ContextMeter
                  items={selectedProject.breakdown}
                  limit={100}
                  title={lang === 'id' ? 'Komposisi Bahasa & Tech' : lang === 'de' ? 'Sprachen & Tech' : 'Languages & Tech'}
                  defaultOpen
                  showRemaining={false}
                  width="100%"
                  radius={16}
                  surfaceColor={dark ? '#02050E' : '#f1f5f9'}
                  color={dark ? '#f8fafc' : '#0f172a'}
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-code text-xs px-2.5 py-1 rounded-md border border-slate-200 dark:border-[#13203D] bg-slate-50 dark:bg-[#02050E] text-slate-700 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-[#13203D]">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-[#13203D] text-xs font-semibold cursor-pointer"
              >
                {t.projects.close}
              </button>
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>{t.projects.viewRepo}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
