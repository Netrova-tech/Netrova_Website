import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Services',     href: '#services' },
  { label: 'Portfolio',    href: '#portfolio' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Careers',      href: '#careers' },
  { label: 'Contact',      href: '#contact' },
  { label: 'Feedback',     href: '#feedback' },
];

export default function Navbar() {
  const [isOpen, setIsOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState('#home');
  const clicking = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map(l => l.href.slice(1));
    const onScroll = () => {
      if (clicking.current) return;
      const scrollY = window.scrollY + window.innerHeight * 0.35;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) current = id;
      }
      setActive(`#${current}`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setActive(href);
    setIsOpen(false);
    clicking.current = true;
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => { clicking.current = false; }, 900);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'navbar-blur shadow-lg' : 'bg-transparent'}`}>
      <style>{`
        .logo-ring {
          position: relative;
          width: 40px; height: 40px;
          border-radius: 12px;
          background: linear-gradient(135deg, #0ea5e9, #06b6d4, #10b981);
          padding: 2px;
          box-shadow: 0 0 16px rgba(14,165,233,0.4), 0 0 32px rgba(14,165,233,0.15);
          transition: box-shadow 0.3s ease, transform 0.3s ease;
          flex-shrink: 0;
        }
        .logo-ring:hover { box-shadow: 0 0 24px rgba(14,165,233,0.6), 0 0 48px rgba(14,165,233,0.2); transform: translateY(-1px); }
        .logo-ring-inner {
          width: 100%; height: 100%;
          border-radius: 10px;
          background: #0a0f1a;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }
        .logo-ring-inner img { width: 100%; height: 100%; object-fit: cover; border-radius: 10px; }
        .logo-text-n {
          font-size: 22px; font-weight: 900;
          background: linear-gradient(135deg, #38bdf8, #06b6d4, #34d399);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: -0.5px;
          font-family: var(--font-display, sans-serif);
        }
        .logo-text-rest {
          font-size: 22px; font-weight: 800;
          color: #f1f5f9;
          letter-spacing: -0.5px;
          font-family: var(--font-display, sans-serif);
        }
        .logo-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: linear-gradient(135deg,#38bdf8,#34d399);
          box-shadow: 0 0 6px rgba(56,189,248,0.8);
          margin-left: 1px;
          margin-bottom: 14px;
          flex-shrink: 0;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* ── Logo ── */}
          <button onClick={() => handleNav('#home')} className="flex items-center gap-3 group">
            <div className="logo-ring">
              <div className="logo-ring-inner">
                <img src="/portfolio/image.png" alt="Netrova logo" />
              </div>
            </div>
            <div className="flex items-end gap-0.5">
              <span className="logo-text-n">N</span>
              <span className="logo-text-rest">etrova</span>
              <span className="logo-dot" />
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  active === link.href
                    ? 'text-sky-400 bg-sky-400/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button onClick={() => handleNav('#careers')} className="btn-outline px-5 py-2.5 text-sm font-semibold rounded-xl">
              We're Hiring
            </button>
            <button onClick={() => handleNav('#contact')} className="btn-primary px-5 py-2.5 text-sm font-semibold text-white rounded-xl">
              Let's Build
            </button>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="navbar-blur border-t border-white/5 px-4 py-4 space-y-1">
          {navLinks.map(link => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className={`w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                active === link.href
                  ? 'text-sky-400 bg-sky-400/10'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="flex gap-2 mt-2">
            <button onClick={() => handleNav('#careers')} className="btn-outline flex-1 py-3 text-sm font-semibold rounded-xl">We're Hiring</button>
            <button onClick={() => handleNav('#contact')} className="btn-primary flex-1 py-3 text-sm font-semibold text-white rounded-xl">Let's Build</button>
          </div>
        </div>
      </div>
    </nav>
  );
}