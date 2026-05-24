import {
  Globe, Layers, Palette, Brain, Cloud, Smartphone, ShoppingCart, MessageSquare, ArrowRight
} from 'lucide-react';

const services = [
  {
    icon: Globe, color: 'text-sky-400', bg: 'from-sky-400/15 to-sky-400/5', border: 'hover:border-sky-400/40',
    title: 'Web Development', description: 'Modern responsive websites and scalable web applications using React, Next.js, and cutting-edge frontend technologies.',
    tags: ['React', 'Next.js', 'TypeScript'],
    image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=500&h=300',
  },
  {
    icon: Layers, color: 'text-emerald-400', bg: 'from-emerald-400/15 to-emerald-400/5', border: 'hover:border-emerald-400/40',
    title: 'Full Stack Development', description: 'Complete frontend and backend solutions with robust architecture, secure APIs, and database optimization.',
    tags: ['Node.js', 'Express', 'PostgreSQL'],
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=500&h=300',
  },
  {
    icon: Palette, color: 'text-rose-400', bg: 'from-rose-400/15 to-rose-400/5', border: 'hover:border-rose-400/40',
    title: 'UI/UX Design', description: 'Award-winning interface design and user experience strategies that engage users and drive conversions.',
    tags: ['Figma', 'Design Systems', 'Prototyping'],
    image: 'https://images.pexels.com/photos/3696957/pexels-photo-3696957.jpeg?auto=compress&cs=tinysrgb&w=500&h=300',
  },
  {
    icon: Brain, color: 'text-amber-400', bg: 'from-amber-400/15 to-amber-400/5', border: 'hover:border-amber-400/40',
    title: 'AI & Automation', description: 'Intelligent systems powered by machine learning, workflow automation, and advanced AI integration.',
    tags: ['ML Models', 'Automation', 'LLMs'],
    image: 'https://images.pexels.com/photos/8386369/pexels-photo-8386369.jpeg?auto=compress&cs=tinysrgb&w=500&h=300',
  },
  {
    icon: Cloud, color: 'text-blue-400', bg: 'from-blue-400/15 to-blue-400/5', border: 'hover:border-blue-400/40',
    title: 'Cloud & DevOps', description: 'Scalable cloud infrastructure, CI/CD pipelines, containerization, and automated deployment solutions.',
    tags: ['AWS', 'Docker', 'CI/CD'],
    image: 'https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=500&h=300',
  },
  {
    icon: Smartphone, color: 'text-teal-400', bg: 'from-teal-400/15 to-teal-400/5', border: 'hover:border-teal-400/40',
    title: 'Mobile Applications', description: 'Native and cross-platform mobile apps optimized for performance, accessibility, and user engagement.',
    tags: ['React Native', 'PWA', 'Responsive'],
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=500&h=300',
  },
  {
    icon: ShoppingCart, color: 'text-orange-400', bg: 'from-orange-400/15 to-orange-400/5', border: 'hover:border-orange-400/40',
    title: 'E-Commerce Solutions', description: 'High-performance e-commerce platforms with secure payments, inventory management, and analytics.',
    tags: ['Payments', 'Inventory', 'Analytics'],
    image: 'https://images.pexels.com/photos/3962286/pexels-photo-3962286.jpeg?auto=compress&cs=tinysrgb&w=500&h=300',
  },
  {
    icon: MessageSquare, color: 'text-cyan-400', bg: 'from-cyan-400/15 to-cyan-400/5', border: 'hover:border-cyan-400/40',
    title: 'Software Consulting', description: 'Strategic technical consulting, architecture design, system modernization, and product roadmap planning.',
    tags: ['Architecture', 'Strategy', 'Roadmap'],
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=500&h=300',
  },
];

const platforms = [
  {
    label: 'Web',
    svg: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
        <rect x="4" y="8" width="56" height="40" rx="4" />
        <rect x="10" y="14" width="18" height="12" rx="1" fill="currentColor" fillOpacity="0.15" />
        <rect x="10" y="30" width="8" height="12" rx="1" fill="currentColor" fillOpacity="0.15" />
        <rect x="20" y="30" width="8" height="6" rx="1" fill="currentColor" fillOpacity="0.15" />
        <line x1="24" y1="48" x2="24" y2="56" />
        <line x1="40" y1="48" x2="40" y2="56" />
        <line x1="16" y1="56" x2="48" y2="56" />
      </svg>
    ),
  },
  {
    label: 'iOS',
    svg: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
        <path d="M40 4c0 0-1 6-6 9" />
        <path d="M32 13c-10 0-18 8-18 20 0 14 10 27 18 27 4 0 6-2 10-2s6 2 10 2c6 0 12-10 14-18-4-2-8-6-8-12 0-5 3-9 7-11-3-5-8-6-13-6-4 0-7 2-10 2-3 0-6-2-10-2z" />
      </svg>
    ),
  },
  {
    label: 'Android',
    svg: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
        <rect x="16" y="22" width="32" height="28" rx="4" />
        <line x1="24" y1="22" x2="20" y2="14" />
        <line x1="40" y1="22" x2="44" y2="14" />
        <circle cx="26" cy="17" r="1.5" fill="currentColor" />
        <circle cx="38" cy="17" r="1.5" fill="currentColor" />
        <line x1="8" y1="28" x2="8" y2="40" strokeLinecap="round" strokeWidth="3" />
        <line x1="56" y1="28" x2="56" y2="40" strokeLinecap="round" strokeWidth="3" />
        <line x1="24" y1="50" x2="24" y2="58" strokeLinecap="round" strokeWidth="3" />
        <line x1="40" y1="50" x2="40" y2="58" strokeLinecap="round" strokeWidth="3" />
        <line x1="26" y1="34" x2="38" y2="34" />
      </svg>
    ),
  },
  {
    label: 'Blockchain',
    svg: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
        <rect x="24" y="4"  width="16" height="12" rx="2" />
        <rect x="4"  y="26" width="16" height="12" rx="2" />
        <rect x="44" y="26" width="16" height="12" rx="2" />
        <rect x="24" y="48" width="16" height="12" rx="2" />
        <line x1="32" y1="16" x2="12" y2="26" />
        <line x1="32" y1="16" x2="52" y2="26" />
        <line x1="12" y1="38" x2="32" y2="48" />
        <line x1="52" y1="38" x2="32" y2="48" />
      </svg>
    ),
  },
  {
    label: 'AI / ML',
    svg: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
        <circle cx="32" cy="32" r="10" />
        <circle cx="32" cy="10" r="4" />
        <circle cx="32" cy="54" r="4" />
        <circle cx="10" cy="32" r="4" />
        <circle cx="54" cy="32" r="4" />
        <circle cx="16" cy="16" r="4" />
        <circle cx="48" cy="48" r="4" />
        <circle cx="48" cy="16" r="4" />
        <circle cx="16" cy="48" r="4" />
        <line x1="32" y1="22" x2="32" y2="14" />
        <line x1="32" y1="42" x2="32" y2="50" />
        <line x1="22" y1="32" x2="14" y2="32" />
        <line x1="42" y1="32" x2="50" y2="32" />
        <line x1="25" y1="25" x2="19" y2="19" />
        <line x1="39" y1="39" x2="45" y2="45" />
        <line x1="39" y1="25" x2="45" y2="19" />
        <line x1="25" y1="39" x2="19" y2="45" />
      </svg>
    ),
  },
  {
    label: 'Cloud',
    svg: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
        <path d="M16 44a12 12 0 0 1 0-24 1 1 0 0 1 .2 0A14 14 0 0 1 44 26a10 10 0 0 1-2 20H16z" />
        <line x1="28" y1="44" x2="28" y2="54" />
        <line x1="36" y1="44" x2="36" y2="58" />
        <line x1="22" y1="56" x2="34" y2="56" />
        <line x1="30" y1="60" x2="42" y2="60" />
      </svg>
    ),
  },
];

export default function Services() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <div className="orb w-80 h-80 bg-sky-500 -top-20 -left-20 opacity-8" />
      <div className="orb w-64 h-64 bg-emerald-400 bottom-0 right-0 opacity-8" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mx-auto mb-6">
            <Layers className="w-3 h-3" />
            What We Build
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-5">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            End-to-end digital solutions crafted with precision and modern technology to accelerate your business growth.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title} className={`group cursor-default overflow-hidden rounded-2xl transition-all duration-350 ${service.border}`}>
                <div className="relative h-40 overflow-hidden bg-slate-900">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                </div>
                <div className="glass-card-inner glass rounded-b-2xl p-6 border border-white/7 border-t-0">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.bg} border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${service.color}`} />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2 leading-tight">{service.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-3">{service.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/8 text-slate-400">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mb-16">
          <button onClick={scrollToContact} className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-white font-semibold rounded-2xl">
            Discuss Your Project <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* ── Technology We Serve strip ── */}
        <div
          className="rounded-3xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div className="text-center pt-10 pb-2 px-6">
            <h3 className="font-display text-2xl lg:text-3xl font-bold text-white mb-2">
              Technology We <span className="gradient-text">Serve</span>
            </h3>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              We build across all major platforms — from pixel-perfect web apps to native mobile, blockchain, and AI-powered systems.
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-0 divide-x divide-white/[0.06] px-4 pb-2 pt-6">
            {platforms.map((p) => (
              <div
                key={p.label}
                className="group flex flex-col items-center gap-3 px-8 py-6 cursor-default transition-all duration-300 hover:bg-white/[0.04]"
              >
                <div className="text-slate-400 group-hover:text-sky-400 transition-colors duration-300">
                  {p.svg}
                </div>
                <span className="text-slate-300 group-hover:text-white text-sm font-semibold transition-colors duration-300">
                  {p.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}