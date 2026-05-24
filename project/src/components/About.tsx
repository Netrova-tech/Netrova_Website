import { useEffect, useState, useRef } from 'react';
import { Eye, Target } from 'lucide-react';

const words = ['founders', 'startups', 'enterprises', 'dreamers', 'builders'];

export default function About() {
  const [wordIdx, setWordIdx] = useState(0);
  const [fade, setFade]       = useState(true);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => {
      setFade(false);
      setTimeout(() => { setWordIdx(i => (i + 1) % words.length); setFade(true); }, 300);
    }, 2000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const anim = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0) scale(1)' : 'translateY(70px) scale(0.95)',
    transition: `opacity 900ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 900ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
  });

  return (
    <section id="about" className="relative overflow-hidden flex items-center justify-center" style={{ height: '100vh' }}>
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="orb w-[500px] h-[500px] bg-sky-600    -top-32  -left-32  opacity-[0.07]" />
      <div className="orb w-[400px] h-[400px] bg-violet-600 -bottom-32 -right-32 opacity-[0.07]" />

      <div ref={ref} className="relative z-10 text-center px-6 max-w-5xl mx-auto w-full flex flex-col gap-8">

        {/* Label */}
        <div style={anim(0)} className="section-label mx-auto w-fit">About Netrova</div>

        {/* Headline */}
        <div style={anim(150)}>
          <h2 className="font-display font-black text-white leading-[1.1]"
            style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.2rem)' }}>
            The studio that{' '}
            <span style={{
              background: 'linear-gradient(135deg,#38bdf8,#34d399)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              opacity: fade ? 1 : 0, transition: 'opacity 0.3s ease',
              display: 'inline-block', minWidth: '220px',
            }}>
              {words[wordIdx]}
            </span>{' '}
            choose to win.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed max-w-xl mx-auto mt-4">
            We craft experiences, solve real problems, and ship products that{' '}
            <span className="text-white font-semibold">move the needle</span> — for founders,
            startups &amp; enterprises worldwide.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-2 gap-4">
          <div style={{ ...anim(280), background: 'rgba(56,189,248,0.05)', borderRadius: '16px' }}
            className="p-6 border border-sky-400/20 text-left hover:border-sky-400/40 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(56,189,248,0.12)', border: '1px solid rgba(56,189,248,0.3)' }}>
                <Eye className="w-4 h-4 text-sky-400" />
              </div>
              <span className="text-sky-400 text-xs font-bold uppercase tracking-widest">Vision</span>
            </div>
            <div className="text-white font-bold text-base mb-1">Most trusted studio worldwide</div>
            <p className="text-slate-400 text-sm leading-relaxed">Bold ideas transform into world-class digital products that scale and inspire.</p>
          </div>

          <div style={{ ...anim(400), background: 'rgba(52,211,153,0.05)', borderRadius: '16px' }}
            className="p-6 border border-emerald-400/20 text-left hover:border-emerald-400/40 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(52,211,153,0.12)', border: '1px solid rgba(52,211,153,0.3)' }}>
                <Target className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">Mission</span>
            </div>
            <div className="text-white font-bold text-base mb-1">Ship clean. Ship fast. Ship right.</div>
            <p className="text-slate-400 text-sm leading-relaxed">Clean design, fast execution, and a measurable product mindset — every time.</p>
          </div>
        </div>

      </div>
    </section>
  );
}