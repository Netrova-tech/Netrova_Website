import { MessageCircle, Search, PenTool, Code, Rocket, HeartHandshake, ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageCircle,
    color: 'text-sky-400',
    bg: 'from-sky-400/15 to-sky-400/5',
    title: 'Discovery Call',
    description: 'We start with a deep-dive consultation to understand your goals, challenges, and vision for the project.',
  },
  {
    number: '02',
    icon: Search,
    color: 'text-emerald-400',
    bg: 'from-emerald-400/15 to-emerald-400/5',
    title: 'Research & Planning',
    description: 'Our team analyzes requirements, researches the market, and creates a detailed project roadmap.',
  },
  {
    number: '03',
    icon: PenTool,
    color: 'text-amber-400',
    bg: 'from-amber-400/15 to-amber-400/5',
    title: 'UI/UX Design',
    description: 'We craft premium wireframes, prototypes, and final designs that align with your brand identity.',
  },
  {
    number: '04',
    icon: Code,
    color: 'text-rose-400',
    bg: 'from-rose-400/15 to-rose-400/5',
    title: 'Development',
    description: 'Our engineers build your product with clean, scalable code using modern frameworks and best practices.',
  },
  {
    number: '05',
    icon: Rocket,
    color: 'text-cyan-400',
    bg: 'from-cyan-400/15 to-cyan-400/5',
    title: 'Testing & Launch',
    description: 'Rigorous QA testing across devices and browsers before a smooth, performance-optimized deployment.',
  },
  {
    number: '06',
    icon: HeartHandshake,
    color: 'text-teal-400',
    bg: 'from-teal-400/15 to-teal-400/5',
    title: 'Ongoing Support',
    description: 'Post-launch, we provide maintenance, updates, and scaling support as your business grows.',
  },
];

export default function Process() {
  return (
    <section id="process" className="section-padding relative overflow-hidden">
      <div className="orb w-72 h-72 bg-cyan-400 bottom-0 -right-20 opacity-8" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mx-auto mb-6">
            <Rocket className="w-3 h-3" />
            Our Methodology
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-5">
            A Proven <span className="gradient-text">Approach</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Our time-tested methodology ensures exceptional results, transparent communication, and on-time delivery.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="glass-card rounded-2xl p-7 group relative overflow-hidden">
                {/* Background number */}
                <div className="absolute top-4 right-4 text-6xl font-display font-bold text-white/3 select-none">
                  {step.number}
                </div>

                {/* Connector arrow for desktop */}
                {index < steps.length - 1 && (index + 1) % 3 !== 0 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <ArrowRight className="w-5 h-5 text-slate-600" />
                  </div>
                )}

                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.bg} border border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 ${step.color}`} />
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <span className={`text-xs font-bold tracking-widest ${step.color}`}>STEP {step.number}</span>
                </div>

                <h3 className="text-white font-semibold text-xl mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
