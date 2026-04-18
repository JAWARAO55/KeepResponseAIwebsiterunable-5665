import { useEffect, useRef, useState } from "react";
import {
  Phone,
  Calendar,
  MessageSquare,
  AlertTriangle,
  Zap,
  Shield,
  DollarSign,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  PhoneIncoming,
  Bot,
  CalendarCheck,
  Flame,
  Droplets,
  Wrench,
  Home,
  Lock,
  Warehouse,
  Users,
  BarChart3,
  Bell,
  Send,
  Globe,
} from "lucide-react";
import { useI18n, type Lang } from "@/lib/i18n";

/* ─── Scroll-reveal hook ───────────────────────────────────── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    const el = ref.current;
    if (el) el.querySelectorAll(".reveal, .reveal-pop").forEach((r) => observer.observe(r));
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ─── Animated counter ─────────────────────────────────────── */
function Counter({ target, suffix = "", duration = 1800 }: { target: number; suffix?: string; duration?: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);
  return <span ref={ref}>{value}{suffix}</span>;
}

/* ─── Typing text ──────────────────────────────────────────── */
function TypingText({ words }: { words: readonly string[] }) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const current = words[idx];
    if (!del && text === current) {
      const t = setTimeout(() => setDel(true), 1800);
      return () => clearTimeout(t);
    }
    if (del && text === "") {
      setDel(false);
      setIdx((i) => (i + 1) % words.length);
      return;
    }
    const t = setTimeout(() => {
      setText(del ? text.slice(0, -1) : current.slice(0, text.length + 1));
    }, del ? 40 : 80);
    return () => clearTimeout(t);
  }, [text, del, idx, words]);
  return (
    <span className="text-emerald">
      {text}
      <span className="animate-blink">|</span>
    </span>
  );
}

/* ─── Language Switcher ────────────────────────────────────── */
function LanguageSwitcher() {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const langs: { code: Lang; label: string; flag: string }[] = [
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "fr", label: "Français", flag: "🇫🇷" },
  ];

  const current = langs.find((l) => l.code === lang)!;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-sm text-slate-light hover:text-white transition-colors cursor-pointer px-2 py-1.5 rounded-lg hover:bg-white/5"
      >
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline">{current.flag} {current.label}</span>
        <span className="sm:hidden">{current.flag}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 bg-navy-deep border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 min-w-[140px]">
          {langs.map((l) => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); setOpen(false); }}
              className={`w-full flex items-center gap-2.5 px-4 py-3 text-sm transition-colors cursor-pointer
                ${lang === l.code ? "bg-emerald/10 text-emerald" : "text-slate-light hover:bg-white/5 hover:text-white"}`}
            >
              <span className="text-base">{l.flag}</span>
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── FAQ accordion ────────────────────────────────────────── */
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#E2E8F0]">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-6 text-left font-display text-lg font-semibold text-navy hover:text-emerald transition-colors cursor-pointer group"
      >
        {question}
        <div className={`w-7 h-7 rounded-full border-2 border-current flex items-center justify-center shrink-0 ml-4 transition-all duration-300 ${open ? "bg-emerald border-emerald rotate-180" : ""}`}>
          <ChevronDown className={`w-4 h-4 transition-colors ${open ? "text-white" : ""}`} />
        </div>
      </button>
      <div className={`overflow-hidden transition-all duration-400 ${open ? "max-h-48 pb-6" : "max-h-0"}`}>
        <p className="text-slate-body leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

/* ─── CTA button ───────────────────────────────────────────── */
function CTAButton({ children, variant = "primary", className = "" }: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "secondary-dark";
  className?: string;
}) {
  const base = "inline-flex items-center gap-2 font-display font-semibold rounded-lg transition-all duration-300 cursor-pointer";
  const variants = {
    primary:        "bg-emerald text-white px-8 py-4 text-base hover:bg-emerald-hover hover:scale-[1.03] hover:shadow-xl hover:shadow-emerald/30 active:scale-[0.98]",
    secondary:      "border-2 border-[#E2E8F0] text-navy px-8 py-4 text-base hover:border-emerald hover:text-emerald hover:scale-[1.02]",
    "secondary-dark":"border-2 border-white/20 text-white px-8 py-4 text-base hover:border-emerald hover:text-emerald hover:scale-[1.02]",
  };
  return <a href="https://calendar.app.google/VZmfw2SnfevnbMMw6" target="_blank" rel="noopener noreferrer" className={`${base} ${variants[variant]} ${className}`}>{children}</a>;
}

/* ─── Solution card ────────────────────────────────────────── */
function SolutionCard({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <div className="solution-card bg-white rounded-2xl p-8 border border-[#E2E8F0] transition-all duration-300 cursor-default group">
      <div className="solution-card-icon w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center mb-5 transition-all duration-300">
        <Icon className="solution-card-icon-svg w-6 h-6 text-emerald transition-colors duration-300" />
      </div>
      <h3 className="font-display text-lg font-bold text-navy mb-2">{title}</h3>
      <p className="text-slate-body text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

/* ─── Live call notification ───────────────────────────────── */
function LiveCallBadge() {
  const { t } = useI18n();
  const callItems = [
    { title: t.call1Title, sub: t.call1Sub },
    { title: t.call2Title, sub: t.call2Sub },
    { title: t.call3Title, sub: t.call3Sub },
    { title: t.call4Title, sub: t.call4Sub },
  ];
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setI((n) => (n + 1) % callItems.length); setVisible(true); }, 400);
    }, 3000);
    return () => clearInterval(id);
  }, [callItems.length]);
  const item = callItems[i];
  return (
    <div className={`absolute -left-4 bottom-12 bg-white rounded-xl shadow-2xl p-4 flex items-center gap-3 max-w-[260px] transition-all duration-400 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}>
      <div className="relative w-10 h-10 shrink-0">
        <div className="sonar-ring" />
        <div className="sonar-ring sonar-ring-2" />
        <div className="w-10 h-10 rounded-full bg-emerald/10 flex items-center justify-center relative z-10">
          <Phone className="w-5 h-5 text-emerald animate-phone-ring" />
        </div>
      </div>
      <div>
        <div className="text-sm font-semibold text-navy">{item.title}</div>
        <div className="text-xs text-slate-light">{item.sub}</div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════ */
export default function Index() {
  const pageRef = useReveal();
  const { t, lang } = useI18n();

  return (
    <div ref={pageRef} className="overflow-x-hidden">

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/images/logo.png" alt="ResponseFlow AI" className="h-9 w-auto rounded-lg" />
            <span className="font-display font-bold text-white text-lg">
              KeepResponse<span className="text-emerald"> AI</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#problem" className="text-sm text-slate-light hover:text-white transition-colors">{t.navProblem}</a>
            <a href="#solution" className="text-sm text-slate-light hover:text-white transition-colors">{t.navSolution}</a>
            <a href="#how-it-works" className="text-sm text-slate-light hover:text-white transition-colors">{t.navHowItWorks}</a>
            <a href="#roi" className="text-sm text-slate-light hover:text-white transition-colors">{t.navROI}</a>
            <a href="#faq" className="text-sm text-slate-light hover:text-white transition-colors">{t.navFAQ}</a>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <a href="https://calendar.app.google/VZmfw2SnfevnbMMw6" target="_blank" rel="noopener noreferrer" className="bg-emerald text-white text-sm font-display font-semibold px-5 py-2.5 rounded-lg hover:bg-emerald-hover transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-emerald/30">
              {t.navBookDemo}
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative bg-navy pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald/8 rounded-full blur-[200px] animate-drift" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald/6 rounded-full blur-[150px] animate-drift-2" />
          <div className="absolute top-1/2 left-1/3 w-[200px] h-[200px] bg-emerald/4 rounded-full blur-[100px] animate-drift-3" />
        </div>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`absolute w-1 h-1 rounded-full bg-emerald/30 animate-drift-${(i % 3) + 1}`}
              style={{ left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 25}%`, animationDelay: `${i * 1.2}s` }} />
          ))}
        </div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald/10 border border-emerald/20 rounded-full px-4 py-2 mb-8 animate-fade-in opacity-0">
                <div className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
                <span className="text-emerald text-sm font-semibold font-display">{t.heroBadge}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] mb-4 animate-fade-in-up opacity-0">
                {t.heroTitle}<br />
                <TypingText words={t.heroTypingWords} />
              </h1>
              <p className="text-xl text-white/80 leading-relaxed mb-4 animate-fade-in-up animation-delay-200 opacity-0">
                {t.heroSub}
              </p>
              <p className="text-base text-slate-light leading-relaxed mb-10 animate-fade-in-up animation-delay-300 opacity-0">
                {t.heroDesc}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-400 opacity-0">
                <CTAButton>{t.heroCTA1} <ArrowRight className="w-4 h-4" /></CTAButton>
                <CTAButton variant="secondary-dark">{t.heroCTA2}</CTAButton>
              </div>
              <div className="grid grid-cols-3 gap-6 mt-14 pt-10 border-t border-white/10 animate-fade-in-up animation-delay-500 opacity-0">
                <div>
                  <div className="font-display text-3xl font-bold text-white">{t.stat1}</div>
                  <div className="text-sm text-slate-light mt-1">{t.stat1Label}</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-bold text-white">
                    <Counter target={98} suffix="%" />
                  </div>
                  <div className="text-sm text-slate-light mt-1">{t.stat2Label}</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-bold text-white">{t.stat3}</div>
                  <div className="text-sm text-slate-light mt-1">{t.stat3Label}</div>
                </div>
              </div>
            </div>
            <div className="relative animate-slide-right animation-delay-300 opacity-0">
              <div className="animate-float rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/30 relative">
                <video autoPlay loop muted playsInline className="w-full h-auto" poster="/images/dashboard.png">
                  <source src="/videos/ai-call.mp4" type="video/mp4" />
                </video>
              </div>
              <LiveCallBadge />
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section id="problem" className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal order-2 lg:order-1">
              <div className="relative">
                <video autoPlay loop muted playsInline className="rounded-2xl w-full h-[420px] object-cover" poster="/images/hero-hvac.jpg">
                  <source src="/videos/hvac-hero.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-navy/40 to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-navy">{t.missedCallsToday}</div>
                      <div className="text-xs text-slate-body">{t.missedCallsRevenue}{" "}
                        <span className="text-red-500 font-bold">$2,400</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="reveal">
                <div className="inline-flex items-center gap-2 text-red-500 text-sm font-display font-semibold mb-4">
                  <AlertTriangle className="w-4 h-4" /> {t.problemLabel}
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-navy leading-[1.15] mb-6">
                  {t.problemTitle} <span className="text-red-500">{t.problemTitleHighlight}</span> {t.problemTitleEnd}
                </h2>
              </div>
              <div className="reveal reveal-delay-1">
                <p className="text-lg text-slate-body leading-relaxed mb-6">{t.problemDesc}</p>
              </div>
              <div className="reveal reveal-delay-2 space-y-3 mb-8">
                {t.problemBullets.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 group">
                    <div className="w-5 h-5 rounded-full bg-red-50 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-red-100 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                    </div>
                    <span className="text-slate-body">{item}</span>
                  </div>
                ))}
              </div>
              <div className="reveal reveal-delay-3 bg-navy rounded-xl p-6">
                <p className="text-white font-display font-semibold text-lg">
                  {t.problemQuote} <span className="text-emerald">{t.problemQuoteHighlight}</span>"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOLUTION ── */}
      <section id="solution" className="py-24 lg:py-32 bg-off-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <div className="inline-flex items-center gap-2 text-emerald text-sm font-display font-semibold mb-4">
              <Zap className="w-4 h-4" /> {t.solutionLabel}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-navy leading-[1.15] mb-5">
              {t.solutionTitle1}<br />{t.solutionTitle2}
            </h2>
            <p className="text-lg text-slate-body max-w-2xl mx-auto">{t.solutionDesc}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <SolutionCard icon={PhoneIncoming} title={t.solCard1Title} desc={t.solCard1Desc} />
            <SolutionCard icon={Shield}        title={t.solCard2Title} desc={t.solCard2Desc} />
            <SolutionCard icon={Calendar}      title={t.solCard3Title} desc={t.solCard3Desc} />
            <SolutionCard icon={Send}          title={t.solCard4Title} desc={t.solCard4Desc} />
            <SolutionCard icon={MessageSquare} title={t.solCard5Title} desc={t.solCard5Desc} />
            <SolutionCard icon={Bell}          title={t.solCard6Title} desc={t.solCard6Desc} />
          </div>
          <div className="reveal text-center mt-10">
            <p className="text-lg text-navy font-display font-semibold">{t.solutionFooter}</p>
          </div>
          <div className="reveal text-center mt-10">
            <CTAButton>{t.heroCTA1} <ArrowRight className="w-4 h-4" /></CTAButton>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24 lg:py-32 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald/4 rounded-full blur-[250px] animate-drift" />
        </div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="text-center mb-20 reveal">
            <div className="inline-flex items-center gap-2 text-emerald text-sm font-display font-semibold mb-4">
              <BarChart3 className="w-4 h-4" /> {t.howLabel}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.15]">{t.howTitle}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { step:"01", icon: PhoneIncoming, title: t.step1Title, desc: t.step1Desc },
              { step:"02", icon: Bot,           title: t.step2Title, desc: t.step2Desc },
              { step:"03", icon: CalendarCheck, title: t.step3Title, desc: t.step3Desc },
            ].map((item, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1} relative`}>
                {i < 2 && (
                  <div className="hidden md:block absolute top-10 left-[calc(100%+1rem)] w-[calc(100%-2rem)] overflow-hidden">
                    <div className="h-[2px] border-t-2 border-dashed border-emerald/30 animate-draw-line" />
                  </div>
                )}
                <div className="text-center group">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-emerald/10 border border-emerald/20 mb-6 relative
                    transition-all duration-500 group-hover:bg-emerald/20 group-hover:scale-110 group-hover:border-emerald/50
                    ${i === 0 ? "animate-float" : i === 1 ? "animate-float-slow" : "animate-float-delay"}`}>
                    <item.icon className="w-9 h-9 text-emerald" />
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-emerald text-white font-display text-xs font-bold flex items-center justify-center">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-light leading-relaxed max-w-sm mx-auto">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROI ── */}
      <section id="roi" className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="reveal">
                <div className="inline-flex items-center gap-2 text-emerald text-sm font-display font-semibold mb-4">
                  <DollarSign className="w-4 h-4" /> {t.roiLabel}
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-navy leading-[1.15] mb-6">
                  {t.roiTitle1} <span className="text-emerald">{t.roiTitleHighlight}</span> {t.roiTitle2}
                </h2>
              </div>
              <div className="reveal reveal-delay-1">
                <p className="text-lg text-slate-body leading-relaxed mb-8">{t.roiDesc}</p>
              </div>
              <div className="reveal reveal-delay-2">
                <p className="text-navy font-display font-bold text-xl mb-10 bg-emerald-light/50 rounded-xl p-5 border border-emerald/20">{t.roiBold}</p>
              </div>
              <div className="reveal reveal-delay-3">
                <CTAButton>{t.heroCTA1} <ArrowRight className="w-4 h-4" /></CTAButton>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { amount: 400,  label: t.roiFurnace, icon: Flame,   bg:"bg-orange-50", tc:"text-orange-500" },
                { amount: 650,  label: t.roiBurst,   icon: Droplets,bg:"bg-blue-50",   tc:"text-blue-500" },
                { amount: 900,  label: t.roiAC,      icon: Zap,     bg:"bg-yellow-50", tc:"text-yellow-600" },
                { amount: 1200, label: t.roiWater,    icon: Wrench,  bg:"bg-emerald-light", tc:"text-emerald" },
              ].map((item, i) => (
                <div key={i} className={`reveal reveal-delay-${i + 1} ${item.bg} rounded-2xl p-6 border border-transparent hover:border-emerald/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
                  <div className="w-10 h-10 rounded-lg bg-white/70 flex items-center justify-center mb-4">
                    <item.icon className={`w-5 h-5 ${item.tc}`} />
                  </div>
                  <div className="font-display text-3xl font-bold text-navy mb-1">
                    $<Counter target={item.amount} duration={1200} />
                  </div>
                  <div className="text-sm text-slate-body">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── IDEAL CLIENT ── */}
      <section className="py-24 lg:py-32 bg-off-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <video autoPlay loop muted playsInline className="rounded-2xl w-full h-[400px] object-cover" poster="/images/dispatch.png">
                <source src="/videos/plumber-work.mp4" type="video/mp4" />
              </video>
            </div>
            <div>
              <div className="reveal">
                <div className="inline-flex items-center gap-2 text-emerald text-sm font-display font-semibold mb-4">
                  <Users className="w-4 h-4" /> {t.clientLabel}
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-navy leading-[1.15] mb-8">{t.clientTitle}</h2>
              </div>
              <div className="reveal reveal-delay-1 grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Flame,     label: t.clientHVAC },
                  { icon: Droplets,  label: t.clientPlumbing },
                  { icon: Zap,       label: t.clientElectrical },
                  { icon: Home,      label: t.clientRoofing },
                  { icon: Lock,      label: t.clientLocksmith },
                  { icon: Warehouse, label: t.clientGarage },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-[#E2E8F0] hover:border-emerald/30 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 cursor-default">
                    <item.icon className="w-5 h-5 text-emerald shrink-0" />
                    <span className="text-sm font-semibold text-navy">{item.label}</span>
                  </div>
                ))}
              </div>
              <div className="reveal reveal-delay-2 bg-navy rounded-xl p-5">
                <p className="text-white font-display text-sm font-semibold">
                  {t.clientQualifier} <span className="text-emerald">{t.clientQualifierHighlight}</span> {t.clientQualifierEnd}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GUARANTEE ── */}
      <section className="py-24 lg:py-32 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald/4 rounded-full blur-[200px] animate-drift-2" />
        </div>
        <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
          <div className="reveal">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-emerald/10 border border-emerald/20 mb-8 mx-auto animate-float-slow">
              <Shield className="w-10 h-10 text-emerald" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.15] mb-6">{t.guaranteeTitle}</h2>
          </div>
          <div className="reveal reveal-delay-1">
            <p className="text-xl text-white/80 leading-relaxed mb-4">
              {t.guaranteeDesc1} <span className="text-emerald font-bold">{t.guaranteeHighlight}</span> {t.guaranteeDesc2}
            </p>
            <p className="text-slate-light font-display font-semibold text-lg mb-10">{t.guaranteeSub}</p>
          </div>
          <div className="reveal reveal-delay-2 inline-flex items-center gap-3 bg-emerald/10 border border-emerald/20 rounded-full px-6 py-3">
            <CheckCircle2 className="w-5 h-5 text-emerald animate-pulse" />
            <span className="text-emerald font-display font-semibold text-sm">{t.guaranteeBadge}</span>
          </div>
          <div className="reveal reveal-delay-3 mt-12">
            <CTAButton>{t.heroCTA1} <ArrowRight className="w-4 h-4" /></CTAButton>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 lg:py-32 bg-white">
        <div className="max-w-[800px] mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <div className="inline-flex items-center gap-2 text-emerald text-sm font-display font-semibold mb-4">
              <MessageSquare className="w-4 h-4" /> {t.faqLabel}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy">{t.faqTitle}</h2>
          </div>
          <div className="reveal reveal-delay-1">
            <FAQItem question={t.faq1Q} answer={t.faq1A} />
            <FAQItem question={t.faq2Q} answer={t.faq2A} />
            <FAQItem question={t.faq3Q} answer={t.faq3A} />
            <FAQItem question={t.faq4Q} answer={t.faq4A} />
            <FAQItem question={t.faq5Q} answer={t.faq5A} />
            <FAQItem question={t.faq6Q} answer={t.faq6A} />
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section id="demo" className="py-24 lg:py-32 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald/5 rounded-full blur-[200px] animate-drift" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-emerald/4 rounded-full blur-[150px] animate-drift-3" />
        </div>
        <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
          <div className="reveal">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-bold text-white leading-[1.15] mb-6">{t.ctaTitle}</h2>
          </div>
          <div className="reveal reveal-delay-1">
            <p className="text-xl text-white/80 leading-relaxed mb-10">{t.ctaDesc}</p>
          </div>
          <div className="reveal reveal-delay-2">
            <CTAButton className="text-lg px-10 py-5 animate-glow-pulse">
              {t.ctaButton} <ArrowRight className="w-5 h-5" />
            </CTAButton>
            <p className="text-slate-light text-sm mt-6 font-display">{t.ctaSub}</p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-navy-deep py-16 border-t border-white/5">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/images/logo.png" alt="ResponseFlow AI" className="h-9 w-auto rounded-lg" />
                <span className="font-display font-bold text-white text-lg">ResponseFlow<span className="text-emerald"> AI</span></span>
              </div>
              <p className="text-slate-light text-sm leading-relaxed">{t.footerDesc}</p>
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-sm mb-4">{t.footerQuickLinks}</h4>
              <div className="space-y-3">
                <a href="#problem" className="block text-sm text-slate-light hover:text-emerald transition-colors">{t.navProblem}</a>
                <a href="#solution" className="block text-sm text-slate-light hover:text-emerald transition-colors">{t.navSolution}</a>
                <a href="#how-it-works" className="block text-sm text-slate-light hover:text-emerald transition-colors">{t.navHowItWorks}</a>
                <a href="#roi" className="block text-sm text-slate-light hover:text-emerald transition-colors">{t.navROI}</a>
                <a href="#faq" className="block text-sm text-slate-light hover:text-emerald transition-colors">{t.navFAQ}</a>
              </div>
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-sm mb-4">{t.footerContact}</h4>
              <a href="mailto:hello@keepresponse.ai" className="text-sm text-slate-light hover:text-emerald transition-colors">hello@keepresponse.ai</a>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-light">© {new Date().getFullYear()} KeepResponse AI. {t.footerRights}</p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-slate-light hover:text-emerald transition-colors">{t.footerPrivacy}</a>
              <a href="#" className="text-xs text-slate-light hover:text-emerald transition-colors">{t.footerTerms}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
