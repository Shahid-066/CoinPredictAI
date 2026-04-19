"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import ScrollCanvas from "@/components/ScrollCanvas";
import { useState, useRef, useEffect } from "react";
import Dashboard from "@/components/pages/Dashboard";
import Portfolio from "@/components/pages/Portfolio";
import Analysis from "@/components/pages/Analysis";
import News from "@/components/pages/News";
import Alerts from "@/components/pages/Alerts";
import PaperTrading from "@/components/pages/PaperTrading";

const TABS = [
  { id: "dashboard",     label: "Dashboard"     },
  { id: "portfolio",     label: "Portfolio"     },
  { id: "analysis",      label: "Analysis"      },
  { id: "news",          label: "News"          },
  { id: "alerts",        label: "Alerts"        },
  { id: "paper-trading", label: "Paper Trading" },
]

export default function Page() {
  const [activeTab, setActiveTab]       = useState("dashboard");
  const [pastAnimation, setPastAnimation] = useState(false);
  const animationRef = useRef<HTMLDivElement>(null);
  const appRef       = useRef<HTMLDivElement>(null);

  // Single scroll tracker for the whole page
  const { scrollYProgress } = useScroll();

  const opacityA = useTransform(scrollYProgress, [0, 0.1, 0.15, 0.25], [0, 1, 1, 0]);
  const yA       = useTransform(scrollYProgress, [0, 0.1, 0.15, 0.25], [20, 0, 0, -20]);
  const opacityB = useTransform(scrollYProgress, [0.25, 0.35, 0.40, 0.50], [0, 1, 1, 0]);
  const yB       = useTransform(scrollYProgress, [0.25, 0.35, 0.40, 0.50], [20, 0, 0, -20]);
  const opacityC = useTransform(scrollYProgress, [0.50, 0.60, 0.65, 0.75], [0, 1, 1, 0]);
  const yC       = useTransform(scrollYProgress, [0.50, 0.60, 0.65, 0.75], [20, 0, 0, -20]);
  const opacityD = useTransform(scrollYProgress, [0.75, 0.85, 0.95, 1], [0, 1, 1, 0]);
  const yD       = useTransform(scrollYProgress, [0.75, 0.85, 0.95, 1], [20, 0, 0, -20]);

  // IntersectionObserver — fires when animation section leaves viewport
  // Track raw scroll position in pixels
const [scrollY, setScrollY] = useState(0);

useEffect(() => {
  const handleScroll = () => setScrollY(window.scrollY);
  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}, []);

// Get animation section height to know exact cutoff
const [animationHeight, setAnimationHeight] = useState(9999);
useEffect(() => {
  const el = animationRef.current;
  if (!el) return;
  setAnimationHeight(el.offsetHeight);
}, []);

// Hide fixed elements when scrolled past animation section
const showFixed = scrollY < animationHeight;

  function scrollToApp() {
    appRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="bg-[#050505] text-white font-sans selection:bg-white/20">

      {/* ── PART 1: Animation ── */}
      <div ref={animationRef} className="relative bg-[#050505]">
        <ScrollCanvas />
      </div>

      {/* Fixed elements — logo + text beats, only during animation */}
      {!pastAnimation && (
  <>
    {/* Logo */}
    <div className="fixed top-0 left-0 right-0 z-50 flex items-center px-8 h-14 pointer-events-none">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center text-sm font-bold">₿</div>
        <span className="font-bold text-lg tracking-tight drop-shadow-[0_0_10px_rgba(0,0,0,0.9)]">
          Coin<span className="text-violet-400">Predict</span> AI
        </span>
      </div>
    </div>

    {/* Beat A — center */}
    <motion.div
      className="fixed inset-0 z-20 flex flex-col items-center justify-center text-center px-4 pointer-events-none"
      style={{ opacity: opacityA, y: yA }}
    >
      <p className="mb-4 text-sm tracking-[0.3em] uppercase text-white/50 font-medium">
        AI-Powered Crypto Intelligence
      </p>
      <h1 className="text-7xl md:text-9xl font-semibold tracking-tighter text-white drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
        CoinPredict
      </h1>
      <p className="mt-6 max-w-lg text-lg md:text-xl text-white/90 tracking-tight font-medium drop-shadow-[0_0_10px_rgba(0,0,0,0.9)]">
        Real-time market intelligence powered by machine learning. Know when to buy, sell, or hold — before the market moves.
      </p>
    </motion.div>

    {/* Beat B — left */}
    <motion.div
      className="fixed inset-y-0 left-0 z-20 w-full md:w-1/2 flex flex-col justify-center px-8 md:pl-24 lg:pl-32 pointer-events-none"
      style={{ opacity: opacityB, y: yB }}
    >
      <p className="mb-3 text-xs tracking-[0.3em] uppercase text-white/40">ML Prediction Engine</p>
      <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-white drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
        Predict the Market
      </h2>
      <p className="mt-6 max-w-sm text-base md:text-lg text-white/90 font-medium drop-shadow-[0_0_10px_rgba(0,0,0,0.9)]">
        Our XGBoost model analyzes RSI, MACD, Bollinger Bands and 8 other indicators to generate BUY / SELL / HOLD signals with a confidence score.
      </p>
      <div className="mt-8 flex gap-4">
        <div className="px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-bold">BUY 84.2%</div>
        <div className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-bold">SELL 72.5%</div>
        <div className="px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-bold">HOLD 70.6%</div>
      </div>
    </motion.div>

    {/* Beat C — right */}
    <motion.div
      className="fixed inset-y-0 right-0 z-20 w-full md:w-1/2 flex flex-col justify-center text-right px-8 md:pr-24 lg:pr-32 pointer-events-none"
      style={{ opacity: opacityC, y: yC }}
    >
      <p className="mb-3 text-xs tracking-[0.3em] uppercase text-white/40">Live Market Data</p>
      <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-white drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
        Always Live
      </h2>
      <p className="mt-6 max-w-sm ml-auto text-base md:text-lg text-white/90 font-medium drop-shadow-[0_0_10px_rgba(0,0,0,0.9)]">
        Connected to Binance API for real-time OHLCV data across BTC, ETH, SOL, BNB and XRP. Signals refresh every 30 seconds.
      </p>
      <div className="mt-8 flex flex-col items-end gap-2">
        {['BTC  $83,240  +2.14%','ETH  $3,812  -1.05%','SOL  $142.5  +3.77%'].map((t,i)=>(
          <div key={i} className="text-sm font-mono text-white/60">{t}</div>
        ))}
      </div>
    </motion.div>

    {/* Beat D — just a scroll hint, no text wall */}
    <motion.div
      className="fixed bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-auto"
      style={{ opacity: opacityD }}
    >
      <span className="text-white/40 text-xs tracking-widest uppercase">Continue scrolling</span>
      <motion.div
        className="w-[1px] h-10 bg-gradient-to-b from-white/40 to-transparent"
        animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      />
    </motion.div>
  </>
)}

      {/* ── Gradient bridge ── */}
      <div className="h-24 bg-gradient-to-b from-[#050505] to-[#0a0a0f]" />

      {/* ── PART 2: App ── */}
      <div ref={appRef} className="relative min-h-screen">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1920&q=80')" }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0a0a0f]/93 via-[#0a0a0f]/88 to-[#140f28]/93" />

        <nav className="sticky top-0 z-50 flex items-center justify-between px-8 h-14 bg-[rgba(10,10,15,0.85)] backdrop-blur-md border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center text-sm font-bold shadow-[0_0_20px_rgba(124,109,250,0.3)]">
              ₿
            </div>
            <span className="font-bold text-lg tracking-tight">
              Coin<span className="text-violet-400">Predict</span> AI
            </span>
          </div>

          <div className="flex items-center gap-1">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === t.id
                    ? "bg-white/10 text-white border border-white/20"
                    : "text-white/50 hover:text-white hover:bg-white/5"
                } ${t.id === "paper-trading"
                    ? "text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/5"
                    : ""
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            LIVE
          </div>
        </nav>

        <div className="relative z-10 max-w-[1400px] mx-auto px-8 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {activeTab === "dashboard"     && <Dashboard />}
              {activeTab === "portfolio"     && <Portfolio />}
              {activeTab === "analysis"      && <Analysis />}
              {activeTab === "news"          && <News />}
              {activeTab === "alerts"        && <Alerts />}
              {activeTab === "paper-trading" && <PaperTrading />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

    </main>
  );
}