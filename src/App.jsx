import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";
import SpideyBot from "./components/SpideyBot";
import WebShooterOverlay from "./components/WebShooterOverlay";
import { playClickSound, playThwipSound } from "./utils/soundFx";

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  { name: "PLAYWRIGHT / POM", cat: "AUTOMATION", level: "ADVANCED", red: true },
  { name: "TYPESCRIPT / JS", cat: "LANGUAGES", level: "ADVANCED", red: true },
  { name: "REACT / NEXT.JS", cat: "FRONTEND", level: "ADVANCED", red: true },
  {
    name: "POSTMAN / REST API",
    cat: "API TESTING",
    level: "ADVANCED",
    red: true,
  },
  {
    name: "GEMINI LIVE / OPENAI / CLAUDE",
    cat: "PROMPT ENG · LLM AUTOMATION",
    level: "ADVANCED",
    red: true,
  },
  {
    name: "TAILWIND CSS / HTML",
    cat: "FRONTEND",
    level: "ADVANCED",
    red: true,
  },
  {
    name: "PYTHON / JAVA / SQL",
    cat: "LANGUAGES & DB",
    level: "PROFICIENT",
    red: false,
  },
  { name: "NODE.JS / NESTJS", cat: "BACKEND", level: "PROFICIENT", red: false },
  {
    name: "REDUX SAGA / CAPACITOR",
    cat: "STATE & MOBILE",
    level: "PROFICIENT",
    red: false,
  },
  {
    name: "JIRA / GIT / CI-CD",
    cat: "TOOLS & AGILE",
    level: "ADVANCED",
    red: true,
  },
];

const PROJECTS = [
  {
    title: "SRIVARI ENTERPRISES WEBSITE",
    desc: "Freelance full-stack business & cargo management website showcasing industrial materials trading, commodity supply, interactive UI animations, and enquiry workflows.",
    tags: ["FULL-STACK", "FRONTEND", "DATABASE", "2026"],
  },
  {
    title: "EYE Q — AI WEB APPLICATION",
    desc: "AI-powered web application featuring responsive frontend architecture, dynamic interactive components, and streamlined user experience.",
    tags: ["REACT.JS", "TYPESCRIPT", "NEXT.JS", "AI APP"],
  },
  {
    title: "PLAYWRIGHT POM AUTOMATION SUITE",
    desc: "60+ automated UI tests using Playwright with TypeScript and Page Object Model covering functional, regression, and E2E workflows — cutting manual effort by ~75%.",
    tags: ["PLAYWRIGHT", "TYPESCRIPT", "POM", "POSTMAN"],
  },
  {
    title: "MERCHANT PORTAL REPORTS & ANDROID",
    desc: "Built 10 merchant report types and 30+ reusable chart/table components with flexible date-range filters, plus Capacitor Android packaging for Play Store.",
    tags: ["REACT.JS", "REDUX SAGA", "SCSS", "CAPACITOR"],
  },
];

const MARQUEE_BASE = [
  "QA ENGINEER",
  "AUTOMATION ENGINEER",
  "FULL STACK DEV",
  "REACT & NEXT.JS",
  "PLAYWRIGHT TS",
];

const MARQUEE_BLACK_BASE = [
  "PLAYWRIGHT TS",
  "QA ENGINEER",
  "REACT & NEXT.JS",
  "AUTOMATION ENGINEER",
  "FULL STACK DEV",
];

const MARQUEE_RED = [
  ...MARQUEE_BASE,
  ...MARQUEE_BASE,
  ...MARQUEE_BASE,
  ...MARQUEE_BASE,
];
const MARQUEE_BLACK = [
  ...MARQUEE_BLACK_BASE,
  ...MARQUEE_BLACK_BASE,
  ...MARQUEE_BLACK_BASE,
  ...MARQUEE_BLACK_BASE,
];

export default function App() {
  const rootRef = useRef(null);
  const hangingRef = useRef(null);
  const profileFrameRef = useRef(null);
  const heroUnmaskedRef = useRef(null);
  const heroRevealRef = useRef(null);
  const marqueeTweensRef = useRef([]);
  const preloaderTlRef = useRef(null);
  const preloaderCounterRef = useRef(null);
  const heroTlRef = useRef(null);
  const heroSectionRef = useRef(null);
  const heroTrailRefs = useRef([]);

  const [symbiote, setSymbiote] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("spydyy_suit") === "symbiote";
  });
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showPreloader, setShowPreloader] = useState(() => {
    if (typeof window === "undefined") return false;
    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    )?.matches;
    return !reducedMotion && !sessionStorage.getItem("spydyy_preloaded");
  });
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [heroHovered, setHeroHovered] = useState(false);
  const [qaTab, setQaTab] = useState("all");
  const [resumeOpen, setResumeOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimerRef = useRef(null);

  const showToastMsg = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(""), 4000);
  };

  useEffect(() => {
    if (typeof document === "undefined") return;
    const mode = symbiote ? "symbiote" : "classic";
    document.documentElement.setAttribute("data-suit", mode);
    localStorage.setItem("spydyy_suit", mode);

    const faviconEl = document.getElementById("dynamic-favicon");
    if (faviconEl) {
      faviconEl.setAttribute(
        "href",
        symbiote
          ? "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%230A0A0A' stroke='%23FB2629' stroke-width='3'/%3E%3Cpath d='M14 22c9 2 14 7 15 15-8-1-13-6-15-15zm36 0c-9 2-14 7-15 15 8-1 13-6 15-15z' fill='%23FB2629'/%3E%3C/svg%3E"
          : "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23DC2626'/%3E%3Cpath d='M14 22c9 2 14 7 15 15-8-1-13-6-15-15zm36 0c-9 2-14 7-15 15 8-1 13-6 15-15z' fill='%23FFFFFF' stroke='%230A0A0A' stroke-width='2.5'/%3E%3C/svg%3E",
      );
    }
  }, [symbiote]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const finishPreloader = () => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("spydyy_preloaded", "1");
    }
    preloaderTlRef.current?.kill();
    setShowPreloader(false);
    heroTlRef.current?.play();
  };

  useEffect(() => {
    if (!showPreloader) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        finishPreloader();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showPreloader]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Entrance
      const heroTl = gsap.timeline({
        paused: showPreloader,
        defaults: { ease: "power3.out" },
      });
      heroTlRef.current = heroTl;
      heroTl
        .from(".hero-web-tl, .hero-web-br", {
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power2.out",
        })
        .from(
          ".hero-eyebrow",
          { x: -30, opacity: 0, clipPath: "inset(0 100% 0 0)", duration: 0.6 },
          "-=0.7",
        )
        .from(
          ".hero-title",
          { y: 40, opacity: 0, clipPath: "inset(100% 0 0 0)", duration: 0.75 },
          "-=0.45",
        )
        .from(".hero-ctas", { y: 20, opacity: 0, duration: 0.5 }, "-=0.35")
        .from(
          heroRevealRef.current,
          { y: 24, opacity: 0, duration: 0.85, ease: "power2.out" },
          "-=0.65",
        );

      // Combo Preloader: Web-Snap Curtain Reveal + QA Boot Sequence
      if (showPreloader) {
        const countObj = { val: 0 };
        const preloaderTl = gsap.timeline({
          onComplete: () => {
            if (typeof window !== "undefined") {
              sessionStorage.setItem("spydyy_preloaded", "1");
            }
            setShowPreloader(false);
          },
        });
        preloaderTlRef.current = preloaderTl;
        preloaderTl
          .fromTo(
            ".preloader-thread",
            { scaleY: 0 },
            {
              scaleY: 1,
              duration: 0.35,
              ease: "power2.out",
              transformOrigin: "top center",
            },
          )
          .fromTo(
            ".preloader-logo",
            { y: -24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, ease: "back.out(1.6)" },
            "-=0.2",
          )
          .to(
            countObj,
            {
              val: 100,
              duration: 0.85,
              ease: "power2.out",
              onUpdate: () => {
                if (preloaderCounterRef.current) {
                  preloaderCounterRef.current.textContent = `${String(
                    Math.round(countObj.val),
                  ).padStart(2, "0")}%`;
                }
              },
            },
            0.1,
          )
          .fromTo(
            ".preloader-line",
            { opacity: 0, x: -10 },
            {
              opacity: 1,
              x: 0,
              stagger: 0.22,
              duration: 0.24,
              ease: "power2.out",
            },
            0.15,
          )
          .to(
            ".preloader-center, .preloader-skip",
            { opacity: 0, scale: 0.96, duration: 0.18, ease: "power2.in" },
            "+=0.05",
          )
          .add(() => heroTl.play(), "-=0.04")
          .to(
            ".preloader-left",
            { xPercent: -100, duration: 0.45, ease: "power4.inOut" },
            "<",
          )
          .to(
            ".preloader-right",
            { xPercent: 100, duration: 0.45, ease: "power4.inOut" },
            "<",
          );
      }

      // Hero Webs Continuous Zoom In & Out
      gsap.fromTo(
        ".hero-web-tl",
        { scale: 0.86 },
        {
          scale: 1.15,
          duration: 3.4,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          transformOrigin: "center center",
        },
      );
      gsap.fromTo(
        ".hero-web-br",
        { scale: 1.14 },
        {
          scale: 0.86,
          duration: 3.8,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          transformOrigin: "center center",
        },
      );

      // Infinite Scrolling Crossed Marquee (smooth pace, slows down on hover)
      const marqueeForward = gsap.fromTo(
        ".marquee-track",
        { xPercent: 0 },
        { xPercent: -50, duration: 20, repeat: -1, ease: "none" },
      );
      const marqueeReverse = gsap.fromTo(
        ".marquee-track-rev",
        { xPercent: -50 },
        { xPercent: 0, duration: 22, repeat: -1, ease: "none" },
      );
      marqueeTweensRef.current = [marqueeForward, marqueeReverse];

      // About Section ScrollTrigger Choreography
      const aboutTl = gsap.timeline({
        scrollTrigger: { trigger: "#about", start: "top 78%", once: true },
      });
      aboutTl
        .from(".about-web-left, .about-web-right", {
          y: -160,
          opacity: 0,
          duration: 1.1,
          ease: "elastic.out(1, 0.65)",
          stagger: 0.12,
        })
        .from(
          ".about-eyebrow",
          { x: -30, opacity: 0, clipPath: "inset(0 100% 0 0)", duration: 0.55 },
          "-=0.8",
        )
        .from(
          ".about-heading",
          { y: 36, opacity: 0, clipPath: "inset(100% 0 0 0)", duration: 0.65 },
          "-=0.4",
        )
        .from(
          hangingRef.current,
          { y: -800, opacity: 0, duration: 1.35, ease: "elastic.out(1, 0.65)" },
          "-=0.6",
        )
        .from(
          ".about-para",
          {
            y: 40,
            opacity: 0,
            rotationX: -45,
            transformOrigin: "bottom center",
            stagger: 0.15,
            duration: 0.75,
            ease: "back.out(1.4)",
          },
          "-=0.95",
        )
        .from(
          ".tech-pill",
          {
            scale: 0.5,
            opacity: 0,
            y: 20,
            stagger: 0.1,
            duration: 0.55,
            ease: "back.out(1.7)",
          },
          "-=0.5",
        );

      // Continuous Ambient Animations (separate from entrances)
      gsap.to(hangingRef.current, {
        rotation: 2.5,
        duration: 2.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        transformOrigin: "top center",
      });
      gsap.to(".spydy-hang-swing", {
        rotation: 3,
        duration: 3.1,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        transformOrigin: "top center",
      });
      gsap.fromTo(
        profileFrameRef.current,
        { boxShadow: "0 10px 25px rgba(220, 38, 38, 0.15)" },
        {
          boxShadow: "0 14px 40px rgba(220, 38, 38, 0.38)",
          duration: 2,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        },
      );
      gsap.to(".about-web-spin-cw", {
        rotation: 360,
        duration: 55,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".about-web-spin-ccw", {
        rotation: -360,
        duration: 65,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".skills-bg-web, .exp-web-tr, .exp-web-bl, .edu-bg-web", {
        rotation: 360,
        duration: 90,
        repeat: -1,
        ease: "none",
      });
      gsap.fromTo(
        ".edu-bg-web, .exp-web-tr, .exp-web-bl",
        { scale: 0.88 },
        {
          scale: 1.14,
          duration: 3.8,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          transformOrigin: "center center",
        },
      );

      gsap.utils.toArray(".tech-pill").forEach((pill, idx) => {
        gsap.to(pill, {
          y: idx % 2 === 0 ? -4 : 4,
          duration: 1.8 + idx * 0.25,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: idx * 0.15,
        });
      });

      gsap.utils.toArray(".stagger-card").forEach((card) => {
        gsap.from(card, {
          y: 20,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: { trigger: card, start: "top 92%", once: true },
        });
      });
      gsap.from(".skill-card", {
        y: 18,
        stagger: 0.05,
        duration: 0.45,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#skills", start: "top 92%", once: true },
      });
      gsap.fromTo(
        ".projects-bg-web, .contact-bg-web",
        { scale: 0.88 },
        {
          scale: 1.14,
          duration: 3.6,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          transformOrigin: "center center",
        },
      );
      gsap.from(".project-card", {
        y: 22,
        stagger: 0.08,
        duration: 0.5,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#projects", start: "top 92%", once: true },
      });
      gsap.from(".spydy-stand-entrance", {
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: "#projects", start: "top 78%", once: true },
      });
      gsap.from(".edu-card", {
        y: 20,
        stagger: 0.1,
        duration: 0.5,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#education", start: "top 92%", once: true },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [qaTab]);

  useEffect(() => {
    const onGlobalMouseMove = (e) => {
      heroTrailRefs.current.forEach((node, idx) => {
        if (!node) return;
        gsap.to(node, {
          x: e.clientX,
          y: e.clientY,
          opacity: Math.max(0.15, 0.72 - idx * 0.1),
          scale: 1 - idx * 0.11,
          duration: 0.16 + idx * 0.055,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    };
    const onGlobalMouseLeave = () => {
      heroTrailRefs.current.forEach((node) => {
        if (!node) return;
        gsap.to(node, { opacity: 0, duration: 0.25, overwrite: "auto" });
      });
    };
    window.addEventListener("mousemove", onGlobalMouseMove, { passive: true });
    document.addEventListener("mouseleave", onGlobalMouseLeave);
    return () => {
      window.removeEventListener("mousemove", onGlobalMouseMove);
      document.removeEventListener("mouseleave", onGlobalMouseLeave);
    };
  }, []);

  const updateRevealCoords = (clientX, clientY) => {
    if (!heroRevealRef.current || !heroUnmaskedRef.current) return;
    const rect = heroRevealRef.current.getBoundingClientRect();
    heroUnmaskedRef.current.style.setProperty(
      "--mx",
      `${clientX - rect.left}px`,
    );
    heroUnmaskedRef.current.style.setProperty(
      "--my",
      `${clientY - rect.top}px`,
    );
  };

  const handleHeroMouseMove = (e) => {
    if (!heroHovered) setHeroHovered(true);
    updateRevealCoords(e.clientX, e.clientY);
  };

  const handleHeroMouseLeave = () => {
    setHeroHovered(false);
  };

  const handleHeroTouch = (e) => {
    const touch = e.touches?.[0];
    if (!touch) return;
    setHeroHovered(true);
    updateRevealCoords(touch.clientX, touch.clientY);
  };

  const handleMarqueeSpeed = (scale) => {
    marqueeTweensRef.current.forEach((tween) => {
      if (tween) {
        gsap.to(tween, {
          timeScale: scale,
          duration: 0.45,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const formData = new FormData(form);
    const senderName = String(formData.get("name") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const senderMessage = String(formData.get("message") || "").trim();

    if (!senderName || !senderEmail || !senderMessage) return;

    const emailjsServiceId =
      import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_xhtwrh7";
    const emailjsTemplateId =
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_rva3fmj";
    const emailjsPublicKey =
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "PNNnwrnBVUtFd23ub";
    const web3Key =
      import.meta.env.VITE_WEB3FORMS_KEY ||
      "05d08b6f-5488-474f-946f-1a6af78a9ee6";
    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    });

    setSending(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      if (emailjsServiceId && emailjsTemplateId && emailjsPublicKey) {
        await emailjs.send(
          emailjsServiceId,
          emailjsTemplateId,
          {
            from_name: senderName,
            from_email: senderEmail,
            reply_to: senderEmail,
            to_name: "Manish Kumar S",
            to_email: "manishbabloo31@gmail.com",
            message: senderMessage,
            submitted_at: submittedAt,
          },
          { publicKey: emailjsPublicKey },
        );
      } else {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `Portfolio Contact from ${senderName}`,
            from_name: "Manish Portfolio",
            name: senderName,
            email: senderEmail,
            replyto: senderEmail,
            message: senderMessage,
            "Submitted At": submittedAt,
          }),
          signal: controller.signal,
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || data?.success === "false" || data?.success === false) {
          throw new Error(data?.message || "Failed to send message");
        }
      }

      showToastMsg("Message sent to Manish!");
      form.reset();
    } catch (err) {
      const reason =
        err?.name === "AbortError"
          ? "Request timed out — opening email app."
          : err?.text || err?.message || "Opening your email app to send directly.";
      showToastMsg(reason);
      const subject = encodeURIComponent(`Portfolio Contact from ${senderName}`);
      const body = encodeURIComponent(
        `Name: ${senderName}\nEmail: ${senderEmail}\nSubmitted At: ${submittedAt}\n\nMessage:\n${senderMessage}`,
      );
      window.location.href = `mailto:manishbabloo31@gmail.com?subject=${subject}&body=${body}`;
    } finally {
      clearTimeout(timeoutId);
      setSending(false);
    }
  };

  const copyText = (text, label) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToastMsg(`${label} copied: ${text}`));
    } else {
      showToastMsg(text);
    }
  };

  return (
    <div ref={rootRef}>
      {/* Combo Preloader: Web-Snap Curtain Reveal + QA Boot Sequence */}
      {showPreloader && (
        <div
          role="dialog"
          aria-label="Loading portfolio"
          onClick={finishPreloader}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none cursor-pointer"
        >
          <div className="preloader-left pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[#0A0A0A] border-r border-red-600/20" />
          <div className="preloader-right pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[#0A0A0A] border-l border-red-600/20" />

          <div className="preloader-center pointer-events-none relative z-10 flex flex-col items-center px-6 text-center">
            <div className="preloader-thread absolute -top-[45vh] left-1/2 -translate-x-1/2 h-[45vh] w-[1.5px] bg-gradient-to-b from-red-600/20 via-[#DC2626] to-[#DC2626]" />

            <svg
              className="mb-2 h-8 w-8 text-[#DC2626] opacity-90"
              viewBox="0 0 64 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <circle cx="32" cy="32" r="24" strokeOpacity="0.45" />
              <circle cx="32" cy="32" r="14" strokeOpacity="0.7" />
              <path d="M32 4v56M4 32h56M12 12l40 40M52 12L12 52" strokeOpacity="0.55" />
            </svg>

            <div className="preloader-logo flex items-baseline gap-4 pt-1">
              <span className="text-4xl sm:text-5xl font-black italic uppercase tracking-tight text-white">
                <span className="text-[#DC2626]">M</span>ANISH.
              </span>
              <span
                ref={preloaderCounterRef}
                className="text-2xl sm:text-3xl font-black italic tabular-nums text-[#DC2626]"
              >
                00%
              </span>
            </div>

            <div className="mt-5 w-full max-w-xs space-y-1.5 rounded-xl border border-neutral-800/90 bg-black/50 px-4 py-3 text-left font-mono text-[11px] sm:text-xs backdrop-blur-sm">
              <div className="preloader-line flex items-center gap-2 text-gray-300">
                <span className="text-[#DC2626] font-bold">✓</span>
                <span>Initializing Playwright POM...</span>
              </div>
              <div className="preloader-line flex items-center gap-2 text-gray-300">
                <span className="text-[#DC2626] font-bold">✓</span>
                <span>Loading AI Voice Modules...</span>
              </div>
              <div className="preloader-line flex items-center gap-2 text-white font-semibold">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>0 Critical Defects Found</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              finishPreloader();
            }}
            className="preloader-skip fixed bottom-6 right-6 z-20 rounded-full border border-neutral-700 bg-neutral-900/90 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-gray-300 transition hover:border-[#DC2626] hover:text-white"
          >
            Skip →
          </button>
        </div>
      )}

      {/* Sticky Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0A0A0A] border-b border-neutral-800 shadow-xl" : "bg-transparent"}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-4 sm:px-10 sm:py-5 lg:px-14">
          <a
            href="#top"
            onClick={() => playClickSound(soundEnabled)}
            className="shrink-0 text-lg sm:text-xl font-black italic tracking-tight uppercase"
          >
            <span className={symbiote ? "text-[#FB2629]" : "text-red-600"}>
              M
            </span>
            <span
              className={
                scrolled || symbiote ? "text-white" : "text-[#0F172A]"
              }
            >
              ANISH.
            </span>
          </a>

          <div className="hidden items-center gap-6 lg:gap-8 md:flex">
            <nav className="flex items-center gap-6 lg:gap-8 text-[11px] font-semibold uppercase tracking-[0.22em]">
              {[
                "About",
                "Experience",
                "Skills",
                "Projects",
                "Education",
                "Contact",
              ].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => playClickSound(soundEnabled)}
                  className={`transition-colors hover:text-[#FB2629] ${scrolled || symbiote ? "text-gray-300" : "text-gray-600"}`}
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = !symbiote;
                  playThwipSound(soundEnabled);
                  setSymbiote(next);
                  showToastMsg(
                    next
                      ? "Symbiote Dark Suit activated!"
                      : "Classic Red Suit activated!",
                  );
                }}
                title="Switch Suit Mode"
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider transition ${
                  symbiote
                    ? "border-[#FB2629]/70 bg-[#141414] text-[#FB2629] hover:bg-[#FB2629] hover:text-white"
                    : scrolled
                      ? "border-neutral-700 bg-neutral-900 text-gray-200 hover:border-red-500"
                      : "border-gray-300 bg-white/85 text-gray-800 hover:border-[#B91C1C] hover:text-[#B91C1C]"
                }`}
              >
                <span>{symbiote ? "Symbiote" : "Classic"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = !soundEnabled;
                  setSoundEnabled(next);
                  if (next) playThwipSound(true);
                  showToastMsg(
                    next ? "Web-Thwip sound ON" : "Web-Thwip sound muted",
                  );
                }}
                aria-label="Toggle UI Sound"
                title={soundEnabled ? "Mute web sounds" : "Enable web sounds"}
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs transition ${
                  soundEnabled
                    ? "border-[#FB2629] bg-[#B91C1C] text-white"
                    : scrolled || symbiote
                      ? "border-neutral-700 bg-neutral-900 text-gray-300 hover:border-[#FB2629]"
                      : "border-gray-300 bg-white/85 text-gray-700 hover:border-[#B91C1C]"
                }`}
              >
                {soundEnabled ? "🔊" : "🔇"}
              </button>
              <a
                href="#contact"
                onClick={() => playThwipSound(soundEnabled)}
                className="inline-flex items-center rounded-full bg-[#B91C1C] px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#991B1B]"
              >
                GET IN TOUCH
              </a>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 md:hidden">
            <a
              href="#contact"
              onClick={() => playThwipSound(soundEnabled)}
              className="whitespace-nowrap rounded-full bg-[#B91C1C] px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-white shadow-sm"
            >
              Get in Touch
            </a>
            <button
              type="button"
              onClick={() => {
                playThwipSound(soundEnabled);
                setSymbiote((s) => !s);
              }}
              aria-label="Toggle Suit Mode"
              className={`whitespace-nowrap rounded-full border px-2 py-1 text-[9px] font-extrabold uppercase ${
                symbiote
                  ? "border-[#FB2629] bg-[#141414] text-[#FB2629]"
                  : scrolled
                    ? "border-gray-700 text-gray-200"
                    : "border-gray-300 bg-white/80 text-gray-800"
              }`}
            >
              {symbiote ? "Symbiote" : "Classic"}
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) playThwipSound(true);
              }}
              aria-label="Toggle UI Sound"
              className={`inline-flex h-6 w-6 items-center justify-center rounded-full border text-[11px] ${
                soundEnabled
                  ? "border-[#FB2629] bg-[#B91C1C] text-white"
                  : scrolled || symbiote
                    ? "border-gray-700 text-gray-300"
                    : "border-gray-300 bg-white/80 text-gray-700"
              }`}
            >
              {soundEnabled ? "🔊" : "🔇"}
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setMobileOpen(!mobileOpen);
              }}
              aria-label="Toggle Menu"
              className={`inline-flex items-center justify-center p-1 transition-colors ${scrolled || symbiote ? "rounded-lg border border-gray-700 text-white" : "text-gray-600 hover:text-red-600"}`}
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-gray-800 bg-[#0A0A0A] px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-xs font-bold uppercase tracking-[0.16em] text-gray-200">
              {[
                "About",
                "Experience",
                "Skills",
                "Projects",
                "Education",
                "Contact",
              ].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setMobileOpen(false);
                  }}
                  className="py-1 hover:text-red-500"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section
          ref={heroSectionRef}
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={handleHeroMouseLeave}
          onTouchStart={handleHeroTouch}
          onTouchMove={handleHeroTouch}
          className="suit-surface relative min-h-[100svh] flex items-end md:items-center overflow-hidden bg-[#FAF9F7]"
        >

          {symbiote && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#FB2629]/20 blur-[110px]"
            />
          )}

          {/* Corner Spiderwebs (Zoom In & Out) */}
          <img
            src="/images/web_zoom.png"
            alt=""
            className="hero-web-watermark hero-web-tl absolute -left-10 -top-10 h-44 w-44 opacity-50 sm:-left-20 sm:-top-20 sm:h-[420px] sm:w-[420px] sm:opacity-45 object-contain z-[15]"
          />
          <img
            src="/images/web_zoom.png"
            alt=""
            className="hero-web-watermark hero-web-br absolute -right-10 -bottom-10 h-48 w-48 opacity-40 sm:-right-12 sm:-bottom-16 sm:h-[420px] sm:w-[420px] sm:opacity-45 object-contain z-[15]"
          />

          {/* Centered Full-Height Portrait + Interactive Mask Reveal */}
          <div
            ref={heroRevealRef}
            className={`hero-reveal-container pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 md:left-[56%] lg:left-1/2 z-10 h-[94svh] sm:h-[92vh] lg:h-[97vh] aspect-[1600/893] flex items-end justify-center select-none ${heroHovered ? "is-revealing" : ""}`}
          >
            <img
              src="/images/hero_masked.png"
              alt="Manish Kumar S Spider-Man Suit"
              className="hero-suit-img h-full w-full object-contain object-bottom select-none"
            />
            <div
              ref={heroUnmaskedRef}
              className="hero-reveal-layer pointer-events-none absolute inset-0 overflow-hidden flex items-end justify-center"
            >
              <img
                src="/images/hero_unmasked.jpg"
                alt="Manish Kumar S"
                className="hero-suit-img h-full w-auto max-w-none object-contain object-bottom scale-[1.04] origin-bottom select-none"
              />
            </div>
          </div>

          {/* Left Hero Typography & CTAs */}
          <div className="relative z-20 mx-auto max-w-7xl w-full px-6 sm:px-10 lg:px-14 pt-44 pb-14 sm:pb-16 md:py-0">
            <div className="max-w-md lg:max-w-lg">
              <p className="suit-accent hero-eyebrow text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-red-700">
                YOUR FRIENDLY NEIGHBORHOOD ENGINEER
              </p>
              <h1
                className="suit-heading hero-title mt-3 text-[2.85rem] sm:text-6xl lg:text-[4.25rem] font-black italic uppercase leading-[0.95] tracking-tight text-[#0F172A]"
                style={{
                  textShadow: symbiote
                    ? "4px 4px 0px #FB2629"
                    : "4px 4px 0px #EF4444",
                }}
              >
                MANISH
                <br />
                KUMAR S.
              </h1>
              <div className="hero-ctas mt-6 sm:mt-7 flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-3.5">
                <a
                  href="#projects"
                  onClick={() => playThwipSound(soundEnabled)}
                  className="inline-flex w-56 sm:w-auto items-center justify-center rounded-lg bg-[#B91C1C] px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#991B1B] hover:shadow-xl"
                >
                  EXPLORE PROJECTS
                </a>
                <button
                  type="button"
                  onClick={() => {
                    playThwipSound(soundEnabled);
                    setResumeOpen(true);
                  }}
                  className="inline-flex w-56 sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#1E293B] hover:shadow-xl"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
                    />
                  </svg>
                  <span>Download Résumé</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Crossed Diagonal Marquee */}
        <div
          onMouseEnter={() => handleMarqueeSpeed(0.28)}
          onMouseLeave={() => handleMarqueeSpeed(1)}
          className="relative -mt-2 mb-2 h-36 sm:h-40 overflow-hidden select-none"
        >
          <div className="absolute inset-x-[-10%] top-1/2 -translate-y-1/2 -rotate-[1.8deg] border-y border-red-600 bg-[#0A0A0A] py-3 sm:py-3.5 shadow-lg">
            <div className="marquee-track-rev items-center text-xs sm:text-[15px] font-black italic uppercase tracking-[0.16em] text-red-500">
              {MARQUEE_BLACK.map((t, i) => (
                <React.Fragment key={i}>
                  <span className="mx-6 sm:mx-8 shrink-0">{t}</span>
                  {i % 2 === 0 ? (
                    <img
                      src="/images/spydy.png"
                      alt=""
                      className="h-8 w-10 sm:h-9 sm:w-11 shrink-0 rounded-sm object-cover border border-red-600/30"
                    />
                  ) : (
                    <img
                      src="/images/web_zoom.png"
                      alt=""
                      className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 object-contain invert opacity-60"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="absolute inset-x-[-10%] top-1/2 -translate-y-1/2 rotate-[1.8deg] z-10 border-y border-[#0A0A0A] bg-[#B91C1C] py-3 sm:py-3.5 shadow-xl">
            <div className="marquee-track items-center text-xs sm:text-[15px] font-black italic uppercase tracking-[0.16em] text-white">
              {MARQUEE_RED.map((t, i) => (
                <React.Fragment key={i}>
                  <span className="mx-6 sm:mx-8 shrink-0">{t}</span>
                  {i % 2 === 0 ? (
                    <img
                      src="/images/web_zoom.png"
                      alt=""
                      className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 object-contain opacity-85"
                    />
                  ) : (
                    <img
                      src="/images/spydy.png"
                      alt=""
                      className="h-8 w-10 sm:h-9 sm:w-11 shrink-0 rounded-sm object-cover border border-black/30"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* About */}
        <section
          id="about"
          className="suit-surface relative overflow-hidden bg-[#FAF9F7] pb-16 sm:pb-24"
        >
          {/* Hanging Corner Spiderwebs */}
          <div className="about-web-left pointer-events-none absolute left-4 sm:left-14 top-0 z-0 flex flex-col items-center">
            <div className="h-32 sm:h-44 w-px bg-gray-300/80" />
            <img
              src="/images/web_zoom.png"
              alt=""
              className="about-web-spin-cw -mt-20 h-56 w-56 sm:h-72 sm:w-72 object-contain opacity-[0.15]"
            />
          </div>
          <div className="about-web-right pointer-events-none absolute right-2 sm:right-8 top-0 z-0 flex flex-col items-center">
            <div className="h-24 sm:h-32 w-px bg-gray-300/80" />
            <img
              src="/images/web_zoom.png"
              alt=""
              className="about-web-spin-ccw -mt-16 h-60 w-60 sm:h-80 sm:w-80 object-contain opacity-[0.18]"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
            <div className="grid items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7 pt-14 sm:pt-20 space-y-6">
                <div>
                  <div className="about-eyebrow inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-red-700">
                    <img
                      src="/images/spydy.png"
                      alt=""
                      className="h-2.5 w-3.5 rounded-[2px] object-cover"
                    />
                    <span>BEHIND THE MASK</span>
                  </div>
                  <h2
                    className="suit-heading about-heading mt-3 text-4xl sm:text-5xl font-black italic uppercase tracking-tight text-[#0F172A]"
                    style={{
                      textShadow: "3px 3px 0px rgba(239, 68, 68, 0.35)",
                    }}
                  >
                    MANISH KUMAR S.
                  </h2>
                </div>

                <div className="perspective-1000 max-w-xl space-y-4">
                  <p className="suit-text about-para text-sm sm:text-[15px] leading-relaxed text-gray-600">
                    I&apos;m a QA Engineer and Full-Stack Developer at NerdyLabs
                    Pvt. Ltd., passionate about building reliable web
                    experiences and testing AI voice agents, conversational IVR,
                    POS, KDS, and payment platforms.
                  </p>
                  <p className="suit-text about-para text-sm sm:text-[15px] leading-relaxed text-gray-600">
                    From authoring Playwright + TypeScript (POM) automation
                    suites that cut manual regression by ~75% and validating 75+
                    REST APIs with Postman, to shipping React.js and Next.js
                    interfaces backed by a B.Tech in CSE (AI &amp; Data
                    Science), I thrive on turning complex systems into seamless,
                    high-quality products.
                  </p>
                </div>

                <div className="pt-4">
                  <div className="inline-block border-b border-gray-200 pb-1.5">
                    <span className="suit-muted text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500">
                      PRIMARY TECH STACK
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {[
                      "Playwright",
                      "TypeScript",
                      "React / Next.js",
                      "Postman",
                      "Gemini Live API",
                      "NestJS & SQL",
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="suit-card tech-pill cursor-default rounded-lg border border-red-200/90 bg-white px-4 py-2 text-xs font-bold text-red-700 shadow-sm transition-colors duration-200 hover:border-red-600 hover:bg-red-600 hover:text-white hover:shadow-md"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center">
                <div
                  ref={hangingRef}
                  className="flex flex-col items-center"
                  style={{ transformOrigin: "top center" }}
                >
                  <div className="h-28 sm:h-44 lg:h-52 w-[1.5px] bg-gradient-to-b from-red-700/20 via-red-700/75 to-[#B91C1C]" />
                  <div
                    ref={profileFrameRef}
                    className="group relative h-64 w-64 sm:h-80 sm:w-80 rounded-full border-[5px] border-[#B91C1C] bg-white p-2 shadow-xl transition-transform duration-300 hover:scale-[1.03]"
                  >
                    <div className="h-full w-full overflow-hidden rounded-full">
                      <img
                        src="/images/profile.jpg"
                        alt="Manish Kumar S"
                        className="h-full w-full scale-[1.04] object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          className="suit-surface-alt relative overflow-hidden border-t border-gray-200 bg-white/60 py-16 sm:py-20"
        >
          <img
            src="/images/web_zoom.png"
            alt=""
            className="exp-web-tr pointer-events-none absolute -right-24 top-8 h-72 w-72 sm:h-[420px] sm:w-[420px] object-contain opacity-[0.14]"
          />
          <img
            src="/images/web_zoom.png"
            alt=""
            className="exp-web-bl pointer-events-none absolute -left-24 bottom-8 h-72 w-72 sm:h-[420px] sm:w-[420px] object-contain opacity-[0.14]"
          />

          <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-red-700">
                CAREER TIMELINE
              </p>
              <h2
                className="suit-heading mt-1.5 text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-[#0F172A]"
                style={{ textShadow: "3px 3px 0px rgba(239, 68, 68, 0.35)" }}
              >
                EXPERIENCE.
              </h2>
              <div className="mx-auto mt-2.5 h-[2.5px] w-10 bg-[#B91C1C] rounded-full" />
            </div>

            <div className="mt-12 space-y-6">
              <article className="suit-card stagger-card rounded-xl border border-gray-200/80 bg-white p-6 sm:p-8 shadow-sm transition-shadow duration-300 hover:border-red-200 hover:shadow-md">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#B91C1C] shadow-[0_0_8px_rgba(185,28,28,0.45)]" />
                      <span className="suit-accent text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                        Jun 2026 – Present
                      </span>
                    </div>
                    <h3 className="suit-heading mt-2 text-xl font-extrabold uppercase tracking-tight text-[#0F172A]">
                      Quality Assurance Engineer
                    </h3>
                    <p className="suit-muted text-sm font-semibold text-gray-500">
                      NerdyLabs Pvt. Ltd. (formerly MaghilHub India Pvt. Ltd.) ·
                      On-Site, Chennai, Tamil Nadu
                    </p>
                  </div>
                  <span className="rounded-full border border-black bg-black px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white shadow-sm">
                    Current
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    ["all", "All"],
                    ["voice", "AI Voice & IVR"],
                    ["insight", "Insight Bot & ETA"],
                    ["automation", "Playwright & API"],
                    ["pos", "POS & Payments"],
                  ].map(([k, label]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => {
                        playClickSound(soundEnabled);
                        setQaTab(k);
                      }}
                      className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider transition ${qaTab === k ? "bg-[#B91C1C] text-white shadow-sm" : "suit-pill border border-gray-300 bg-white text-gray-700 hover:border-[#B91C1C] hover:text-[#B91C1C]"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {(qaTab === "all" || qaTab === "voice") && (
                    <div className="suit-card-subtle group relative overflow-hidden rounded-xl border border-gray-200/80 bg-[#FAF9F7] p-4 shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#B91C1C] hover:shadow-md">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#B91C1C] transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                      <div className="relative z-10">
                        <h4 className="suit-heading text-xs font-extrabold uppercase tracking-wider text-[#0F172A] transition-colors duration-300 group-hover:text-white">
                          AI Voice Ordering &amp; Conversational IVR
                        </h4>
                        <ul className="suit-text mt-2 space-y-1.5 text-xs leading-relaxed text-gray-600 list-disc pl-4 transition-colors duration-300 group-hover:text-red-50 [&_strong]:text-gray-900 group-hover:[&_strong]:text-white">
                          <li>
                            Conducted E2E testing of AI Voice Agent, Voice
                            Ordering, and IVR across{" "}
                            <strong>300+ call scenarios</strong>.
                          </li>
                          <li>
                            Tested Twilio telephony and Gemini Live API
                            integrations, reporting <strong>150+ issues</strong>{" "}
                            on latency, voice consistency, and call handling.
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                  {(qaTab === "all" || qaTab === "insight") && (
                    <div className="suit-card-subtle group relative overflow-hidden rounded-xl border border-gray-200/80 bg-[#FAF9F7] p-4 shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#B91C1C] hover:shadow-md">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#B91C1C] transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                      <div className="relative z-10">
                        <h4 className="suit-heading text-xs font-extrabold uppercase tracking-wider text-[#0F172A] transition-colors duration-300 group-hover:text-white">
                          AI Insight Bot &amp; ETA Prediction
                        </h4>
                        <ul className="suit-text mt-2 space-y-1.5 text-xs leading-relaxed text-gray-600 list-disc pl-4 transition-colors duration-300 group-hover:text-red-50 [&_strong]:text-gray-900 group-hover:[&_strong]:text-white">
                          <li>
                            Validated web-scraped data pipelines, structured
                            extraction, and generated business insights.
                          </li>
                          <li>
                            Tested AI Check-in Booking &amp; ETA Prediction across{" "}
                            <strong>50+ scenarios</strong>, catching a critical
                            section-availability logic defect.
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                  {(qaTab === "all" || qaTab === "automation") && (
                    <div className="suit-card-subtle group relative overflow-hidden rounded-xl border border-gray-200/80 bg-[#FAF9F7] p-4 shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#B91C1C] hover:shadow-md">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#B91C1C] transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                      <div className="relative z-10">
                        <h4 className="suit-heading text-xs font-extrabold uppercase tracking-wider text-[#0F172A] transition-colors duration-300 group-hover:text-white">
                          Test Automation &amp; API Validation
                        </h4>
                        <ul className="suit-text mt-2 space-y-1.5 text-xs leading-relaxed text-gray-600 list-disc pl-4 transition-colors duration-300 group-hover:text-red-50 [&_strong]:text-gray-900 group-hover:[&_strong]:text-white">
                          <li>
                            Developed{" "}
                            <strong>60+ Playwright + TypeScript (POM)</strong> UI
                            tests, reducing manual regression effort by{" "}
                            <strong>~75%</strong>.
                          </li>
                          <li>
                            Performed REST API testing on{" "}
                            <strong>75+ endpoints</strong> with Postman for
                            payload and AI/UI consistency.
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                  {(qaTab === "all" || qaTab === "pos") && (
                    <div className="suit-card-subtle group relative overflow-hidden rounded-xl border border-gray-200/80 bg-[#FAF9F7] p-4 shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#B91C1C] hover:shadow-md">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#B91C1C] transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                      <div className="relative z-10">
                        <h4 className="suit-heading text-xs font-extrabold uppercase tracking-wider text-[#0F172A] transition-colors duration-300 group-hover:text-white">
                          POS, KDS, Payments &amp; JIRA
                        </h4>
                        <ul className="suit-text mt-2 space-y-1.5 text-xs leading-relaxed text-gray-600 list-disc pl-4 transition-colors duration-300 group-hover:text-red-50 [&_strong]:text-gray-900 group-hover:[&_strong]:text-white">
                          <li>
                            Executed E2E testing across POS, Merchant App, and KDS
                            (<strong>200+ workflows</strong>) plus EOD
                            reconciliation &amp; 4 payment modules.
                          </li>
                          <li>
                            Logged and tracked{" "}
                            <strong>400+ defects in JIRA</strong> (180
                            critical/high) across 4 release cycles.
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </article>

              <article className="suit-card stagger-card group relative overflow-hidden rounded-xl border border-gray-200/80 bg-white p-6 sm:p-8 shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#B91C1C] hover:shadow-lg">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#B91C1C] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="relative z-10">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#B91C1C] shadow-[0_0_8px_rgba(185,28,28,0.45)] transition-colors duration-300 group-hover:bg-white group-hover:shadow-[0_0_8px_rgba(255,255,255,0.65)]" />
                        <span className="suit-accent text-xs font-bold uppercase tracking-wider text-[#B91C1C] transition-colors duration-300 group-hover:text-red-100">
                          Jan 2026 – May 2026
                        </span>
                      </div>
                      <h3 className="suit-heading mt-2 text-xl font-extrabold uppercase tracking-tight text-[#0F172A] transition-colors duration-300 group-hover:text-white">
                        Software Development Intern
                      </h3>
                      <p className="suit-muted text-sm font-semibold text-gray-500 transition-colors duration-300 group-hover:text-red-100/90">
                        NerdyLabs Pvt. Ltd. (formerly MaghilHub India Pvt. Ltd.) ·
                        On-Site, Chennai, Tamil Nadu
                      </p>
                    </div>
                    <span className="suit-pill shrink-0 rounded-full border border-gray-200 bg-white px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-700 shadow-sm transition-[background-color,border-color,color] duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
                      Internship
                    </span>
                  </div>
                  <ul className="suit-text mt-4 space-y-2 text-sm text-gray-600 list-disc pl-5 transition-colors duration-300 group-hover:text-red-50 [&_strong]:text-gray-900 group-hover:[&_strong]:text-white">
                    <li>
                      Developed the <strong>Reports module</strong> of the
                      Merchant Portal using React.js, Next.js, TypeScript, SCSS,
                      and Redux Saga (10 report types).
                    </li>
                    <li>
                      Built{" "}
                      <strong>
                        30+ reusable chart and data-table components
                      </strong>{" "}
                      with flexible date-range filters for operational metrics.
                    </li>
                    <li>
                      Designed responsive mobile/desktop UIs, assisted packaging
                      into an Android app via <strong>Capacitor</strong>, and
                      supported NestJS API integration.
                    </li>
                  </ul>
                </div>
              </article>

              <article className="suit-card stagger-card group relative overflow-hidden rounded-xl border border-gray-200/80 bg-white p-6 sm:p-8 shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#B91C1C] hover:shadow-lg">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#B91C1C] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="relative z-10">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#B91C1C] shadow-[0_0_8px_rgba(185,28,28,0.45)] transition-colors duration-300 group-hover:bg-white group-hover:shadow-[0_0_8px_rgba(255,255,255,0.65)]" />
                        <span className="suit-accent text-xs font-bold uppercase tracking-wider text-[#B91C1C] transition-colors duration-300 group-hover:text-red-100">
                          Nov 2025 – Dec 2025
                        </span>
                      </div>
                      <h3 className="suit-heading mt-2 text-xl font-extrabold uppercase tracking-tight text-[#0F172A] transition-colors duration-300 group-hover:text-white">
                        Front-End Developer Intern
                      </h3>
                      <p className="suit-muted text-sm font-semibold text-gray-500 transition-colors duration-300 group-hover:text-red-100/90">
                        Eagle Tech IT Solutions · Chennai, Tamil Nadu
                      </p>
                    </div>
                    <span className="suit-pill shrink-0 rounded-full border border-gray-200 bg-white px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-700 shadow-sm transition-[background-color,border-color,color] duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
                      Internship
                    </span>
                  </div>
                  <ul className="suit-text mt-4 space-y-2 text-sm text-gray-600 list-disc pl-5 transition-colors duration-300 group-hover:text-red-50 [&_strong]:text-gray-900 group-hover:[&_strong]:text-white">
                    <li>
                      Developed responsive web pages and modules using HTML, CSS,
                      and JavaScript across desktop and mobile viewports.
                    </li>
                    <li>
                      Participated in client meetings to gather requirements,
                      deliver under defined contracts, and perform cross-browser
                      debugging.
                    </li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section
          id="skills"
          className="relative overflow-hidden mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px]">
            <img
              src="/images/web_zoom.png"
              alt=""
              className="skills-bg-web h-full w-full object-contain opacity-[0.08]"
            />
          </div>
          <img
            src="/images/spydy_hang.png"
            alt=""
            className="spydy-hang-swing pointer-events-none hidden lg:block absolute right-2 xl:right-6 top-0 z-20 h-64 xl:h-72 w-auto object-contain drop-shadow-lg"
            style={{ transformOrigin: "top center" }}
          />

          <div className="relative z-10 text-center">
            <p className="suit-accent text-[11px] font-extrabold uppercase tracking-[0.22em] text-red-700">
              ARSENAL &amp; EXPERTISE
            </p>
            <h2
              className="suit-heading mt-1.5 text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-[#0F172A]"
              style={{ textShadow: "3px 3px 0px rgba(239, 68, 68, 0.35)" }}
            >
              TECHNICAL SKILLS.
            </h2>
            <div className="mx-auto mt-2.5 h-[2.5px] w-10 bg-[#B91C1C] rounded-full" />
          </div>

          <div className="relative z-10 mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
            {SKILLS.map((s) => (
              <div
                key={s.name}
                className="suit-card skill-card group relative overflow-hidden flex items-center justify-between gap-4 rounded-xl border border-gray-200/80 bg-white px-5 py-4 shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#B91C1C] hover:shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#B91C1C] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#B91C1C] shadow-[0_0_8px_rgba(185,28,28,0.45)] transition-colors duration-300 group-hover:bg-white group-hover:shadow-[0_0_8px_rgba(255,255,255,0.65)]" />
                  <div className="min-w-0">
                    <div className="suit-heading text-sm font-extrabold uppercase tracking-tight text-[#0F172A] transition-colors duration-300 group-hover:text-white">
                      {s.name}
                    </div>
                    <div className="suit-muted mt-0.5 text-[10px] font-bold uppercase leading-snug tracking-[0.12em] text-gray-400 transition-colors duration-300 group-hover:text-red-100/90">
                      {s.cat}
                    </div>
                  </div>
                </div>
                <span className="suit-pill relative z-10 shrink-0 rounded-full border border-gray-200 bg-white px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-700 shadow-sm transition-[background-color,border-color,color] duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
                  {s.level}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="suit-surface-alt relative overflow-hidden border-t border-gray-200 bg-white/60 py-16 sm:py-20"
        >
          <img
            src="/images/web_zoom.png"
            alt=""
            className="projects-bg-web pointer-events-none absolute -right-16 -top-10 h-80 w-80 sm:h-[460px] sm:w-[460px] object-contain opacity-[0.14]"
          />
          <img
            src="/images/spydy_stand.png"
            alt=""
            className="spydy-stand-entrance pointer-events-none hidden lg:block absolute left-2 xl:left-6 bottom-0 z-20 h-80 xl:h-96 w-auto object-contain drop-shadow-xl"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="suit-accent text-[11px] font-extrabold uppercase tracking-[0.22em] text-red-700">
                FEATURED WORKS
              </p>
              <h2
                className="suit-heading mt-1.5 text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-[#0F172A]"
                style={{ textShadow: "3px 3px 0px rgba(239, 68, 68, 0.35)" }}
              >
                PROJECTS.
              </h2>
              <div className="mx-auto mt-2.5 h-[2.5px] w-10 bg-[#B91C1C] rounded-full" />
            </div>

            <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2 lg:pl-16">
              {PROJECTS.map((p) => (
                <article
                  key={p.title}
                  className="suit-card project-card group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-gray-200/90 bg-white p-6 sm:p-7 shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#B91C1C] hover:shadow-[0_12px_30px_rgba(185,28,28,0.12)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[4px] origin-left scale-x-0 bg-[#B91C1C] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="suit-heading text-base font-extrabold uppercase tracking-tight text-[#0F172A] transition-colors duration-300 group-hover:text-[#B91C1C]">
                        {p.title}
                      </h3>
                      <a
                        href="https://github.com/manish-io31"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playClickSound(soundEnabled)}
                        aria-label="View on GitHub"
                        className="shrink-0 text-gray-400 transition-colors duration-300 group-hover:text-[#B91C1C]"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M14 3h7v7m0-7L10 14M19 14v5a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h5"
                          />
                        </svg>
                      </a>
                    </div>
                    <p className="suit-text mt-3 text-sm leading-relaxed text-slate-600">
                      {p.desc}
                    </p>
                  </div>
                  <div>
                    <div className="my-4 h-px bg-gray-100/20" />
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="suit-pill rounded-md border border-gray-200 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600 transition-colors duration-300 group-hover:border-red-300 group-hover:text-[#B91C1C]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section
          id="education"
          className="relative overflow-hidden mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[480px]">
            <img
              src="/images/web_zoom.png"
              alt=""
              className="edu-bg-web h-full w-full object-contain opacity-[0.08]"
            />
          </div>

          <div className="relative z-10 text-center">
            <p className="suit-accent text-[11px] font-extrabold uppercase tracking-[0.22em] text-red-700">
              ACADEMIC
            </p>
            <h2
              className="suit-heading mt-1.5 text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-[#0F172A]"
              style={{ textShadow: "3px 3px 0px rgba(239, 68, 68, 0.35)" }}
            >
              EDUCATION.
            </h2>
            <div className="mx-auto mt-2.5 h-[2.5px] w-10 bg-[#B91C1C] rounded-full" />
          </div>

          <div className="relative z-10 mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
            <div className="suit-card edu-card rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="suit-accent text-xs font-extrabold uppercase tracking-wider text-red-600">
                  2026 – 2028
                </span>
                <span className="suit-pill rounded-full border border-gray-200 px-2.5 py-0.5 text-[10px] font-bold uppercase text-gray-600">
                  Chennai, Tamil Nadu
                </span>
              </div>
              <h3 className="suit-heading mt-3 text-lg font-extrabold uppercase tracking-tight text-gray-950">
                Loyola College, Chennai
              </h3>
              <p className="suit-text mt-1 text-sm font-medium text-gray-600">
                Master of Business Administration (MBA) in Finance
              </p>
            </div>

            <div className="suit-card edu-card rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="suit-accent text-xs font-extrabold uppercase tracking-wider text-red-600">
                  2022 – 2026
                </span>
                <span className="suit-pill rounded-full border border-gray-200 px-2.5 py-0.5 text-[10px] font-bold uppercase text-gray-600">
                  Avadi, Tamil Nadu
                </span>
              </div>
              <h3 className="suit-heading mt-3 text-lg font-extrabold uppercase tracking-tight text-gray-950">
                Vel Tech Rangarajan Dr. Sagunthala R&amp;D Institute of Science
                and Technology
              </h3>
              <p className="suit-text mt-1 text-sm font-medium text-gray-600">
                B.Tech in Computer Science and Engineering (AI &amp; Data
                Science)
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="suit-surface relative overflow-hidden border-t border-gray-200 bg-[#FAF9F7] py-14 sm:py-16"
        >
          <img
            src="/images/web_zoom.png"
            alt=""
            className="contact-bg-web pointer-events-none absolute -left-24 -bottom-16 h-80 w-80 sm:h-[460px] sm:w-[460px] object-contain opacity-[0.11]"
          />

          <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <img
              src="/images/spydy_hang.png"
              alt=""
              className="spydy-hang-swing pointer-events-none hidden md:block absolute -right-8 lg:-right-12 xl:-right-14 -top-14 sm:-top-16 z-20 h-[470px] lg:h-[520px] w-auto object-contain drop-shadow-lg"
              style={{ transformOrigin: "top center" }}
            />

            <div className="mx-auto max-w-[700px]">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-red-700">
                  <img
                    src="/images/spydy.png"
                    alt=""
                    className="h-2.5 w-3.5 rounded-[2px] object-cover"
                  />
                  <span>GET IN TOUCH</span>
                </div>
                <h2
                  className="suit-heading mt-1.5 text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-[#0F172A]"
                  style={{ textShadow: "3px 3px 0px rgba(239, 68, 68, 0.35)" }}
                >
                  CONTACT.
                </h2>
                <div className="mx-auto mt-2.5 h-[2.5px] w-10 bg-[#B91C1C] rounded-full" />
              </div>

              <form
                onSubmit={handleContactSubmit}
                className="suit-card relative z-10 mt-8 rounded-2xl border border-gray-200/80 bg-white p-6 sm:p-8 shadow-[0_10px_35px_rgba(15,23,42,0.06)] space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="suit-muted block text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-600">
                      YOUR NAME
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Peter Parker"
                      className="suit-input mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/10 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="suit-muted block text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-600">
                      YOUR EMAIL
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="peter@stark.com"
                      className="suit-input mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/10 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="suit-muted block text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-600">
                    MESSAGE
                  </label>
                  <textarea
                    rows="4"
                    name="message"
                    required
                    placeholder="Let's build something amazing together..."
                    className="suit-input mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/10 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  onClick={() => playClickSound(soundEnabled)}
                  className="w-full rounded-lg bg-[#991B1B] py-3.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#7F1D1D] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? "SENDING..." : "SEND MESSAGE"}
                </button>
              </form>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    copyText("manishbabloo31@gmail.com", "Email");
                  }}
                  className="suit-pill rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-slate-700 shadow-sm transition hover:border-[#B91C1C] hover:text-[#B91C1C]"
                >
                  manishbabloo31@gmail.com
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    copyText("+91 97919 18333", "Phone");
                  }}
                  className="suit-pill rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-slate-700 shadow-sm transition hover:border-[#B91C1C] hover:text-[#B91C1C]"
                >
                  +91 97919 18333
                </button>
                <a
                  href="https://www.linkedin.com/in/manish-kumar-s-a4b5222ab/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickSound(soundEnabled)}
                  className="suit-pill rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-slate-700 shadow-sm transition hover:border-[#B91C1C] hover:text-[#B91C1C]"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://github.com/manish-io31"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickSound(soundEnabled)}
                  className="suit-pill rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-slate-700 shadow-sm transition hover:border-[#B91C1C] hover:text-[#B91C1C]"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Global GSAP Crimson Cursor Trail across entire screen */}
      <div className="pointer-events-none fixed inset-0 z-[85] hidden md:block">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            ref={(el) => {
              heroTrailRefs.current[i] = el;
            }}
            style={{ opacity: 0, transform: "translate(-50%, -50%)" }}
            className={`absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full ${
              i === 0
                ? "h-2.5 w-2.5 bg-[#FB2629] shadow-[0_0_12px_rgba(251,38,41,0.8)]"
                : "h-2 w-2 border border-[#DC2626]/70 bg-[#DC2626]/30"
            }`}
          />
        ))}
      </div>

      {/* Spider-Man Web Shooter Burst on Screen Touch / Click */}
      <WebShooterOverlay symbiote={symbiote} soundEnabled={soundEnabled} />

      {/* Talk to Spidey-Bot Voice & Text Assistant */}
      <SpideyBot
        symbiote={symbiote}
        soundEnabled={soundEnabled}
        onOpenResume={() => setResumeOpen(true)}
      />

      {toast && (
        <div className="fixed bottom-6 left-6 z-[80] rounded-full bg-[#0A0A0A] px-4 py-2.5 text-xs font-bold text-white shadow-lg border border-red-600">
          {toast}
        </div>
      )}

      {resumeOpen && (
        <div
          onClick={(e) => e.target === e.currentTarget && setResumeOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <div
            id="resumeModalContent"
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xl"
          >
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
              <h2 className="text-base sm:text-lg font-extrabold uppercase tracking-tight text-gray-950">
                Manish Kumar S — Résumé
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="/Manish_Kumar_S_Resume.pdf"
                  download="Manish_Kumar_S_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C] px-4 py-1.5 text-xs font-bold uppercase text-white shadow-sm transition hover:bg-[#991B1B]"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
                    />
                  </svg>
                  <span>Download PDF</span>
                </a>
                <a
                  href="/Manish_Kumar_S_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-gray-300 px-3.5 py-1.5 text-xs font-bold uppercase text-gray-700 transition hover:border-[#B91C1C] hover:text-[#B91C1C]"
                >
                  Open Tab
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  className="rounded-full border border-gray-300 px-3.5 py-1.5 text-xs font-bold uppercase text-gray-700 transition hover:bg-gray-100"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="mt-4 flex-1 overflow-hidden">
              <iframe
                src="/Manish_Kumar_S_Resume.pdf#view=FitH"
                title="Manish Kumar S Resume PDF"
                className="h-[74vh] w-full rounded-xl border border-gray-200 bg-gray-50"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
