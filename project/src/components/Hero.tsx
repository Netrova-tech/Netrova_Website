import { useEffect, useState } from 'react';
import { ArrowRight, Play, ChevronDown } from 'lucide-react';

const fullText = 'Transform Your Vision Into Exceptional Digital Products';
const GRAD_WORD = 'Exceptional';
const GRAD_START = fullText.indexOf(GRAD_WORD);
const GRAD_END = GRAD_START + GRAD_WORD.length;

// Line break positions (space indices where we want a new line)
// "Transform Your Vision " = 0-21, "Into Exceptional " = 22-38, "Digital Products" = 39-54
const LINE_BREAKS = [21, 38]; // after index 21 and 38 start new lines

export default function Hero() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= fullText.length) return;
    const t = setTimeout(() => setCount(c => c + 1), 60);
    return () => clearTimeout(t);
  }, [count]);

  const done = count >= fullText.length;

  const scrollToContact  = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToServices = () => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });

  // Build lines of individual letter spans
  const lines: React.ReactNode[][] = [[], [], []];
  for (let i = 0; i < count; i++) {
    const char = fullText[i];
    const lineIdx = i <= LINE_BREAKS[0] ? 0 : i <= LINE_BREAKS[1] ? 1 : 2;
    const isGrad = i >= GRAD_START && i < GRAD_END;
    lines[lineIdx].push(
      <span
        key={i}
        className={isGrad ? 'gradient-text' : ''}
        style={{
          display: 'inline',
          animation: 'letterPop 0.2s ease forwards',
        }}
      >
        {char}
      </span>
    );
  }

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg hero-gradient-bg">
      <style>{`
        @keyframes letterPop {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="orb animate-float w-96 h-96 bg-sky-400 -top-20 -left-20" />
      <div className="orb animate-float-delay w-80 h-80 bg-emerald-400 top-1/2 -right-20" />
      <div className="orb animate-float w-64 h-64 bg-blue-500 bottom-20 left-1/4" style={{ animationDelay: '4s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-sky-400/5 animate-spin-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full border border-emerald-400/5 animate-spin-slow pointer-events-none" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">

        <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-sm font-medium text-indigo-300 mb-8 animate-fade-in">
          Trusted by modern engineering teams for next-gen digital products
        </div>

        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-6">
          <span className="block min-h-[1em]">{lines[0]}</span>
          <span className="block min-h-[1em]">{lines[1]}</span>
          <span className="block min-h-[1em]">
            {lines[2]}
            {!done && (
              <span className="inline-block w-[3px] h-[0.8em] bg-sky-400 ml-[2px] align-middle"
                style={{ animation: 'cursorBlink 0.8s step-end infinite' }} />
            )}
          </span>
        </h1>

        <style>{`@keyframes cursorBlink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>

        <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
          style={{ opacity: done ? 1 : 0, transform: done ? 'translateY(0)' : 'translateY(16px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}>
          We create stunning web applications, scalable systems, and intelligent solutions that drive real business impact. From concept to launch, we deliver excellence.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          style={{ opacity: done ? 1 : 0, transform: done ? 'translateY(0)' : 'translateY(16px)', transition: 'opacity 0.5s ease 0.15s, transform 0.5s ease 0.15s' }}>
          <button onClick={scrollToContact} className="btn-primary flex items-center gap-2 px-8 py-4 text-white font-semibold rounded-2xl text-base">
            See Our Work <ArrowRight className="w-5 h-5" />
          </button>
          <button onClick={scrollToServices} className="btn-outline flex items-center gap-2 px-8 py-4 font-semibold rounded-2xl text-base">
            <Play className="w-4 h-4 fill-indigo-400" /> Our Services
          </button>
        </div>

      </div>

      <button onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-sky-400 transition-colors animate-bounce"
        style={{ opacity: done ? 1 : 0, transition: 'opacity 0.5s ease 0.3s' }}>
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
}