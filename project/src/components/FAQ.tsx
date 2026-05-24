import { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'What types of projects do you handle?',
    a: 'Web apps, e-commerce, AI/ML systems, mobile-friendly apps, cloud infrastructure, and custom software — for startups to enterprises.',
  },
  {
    q: 'How long does a project take?',
    a: 'Simple sites: 2–4 weeks. Mid-sized apps: 6–12 weeks. Enterprise platforms: 3–6 months. Detailed timelines are set during discovery.',
  },
  {
    q: 'What technologies do you specialize in?',
    a: 'React, Next.js, TypeScript, Node.js, Python, AWS, Docker, PostgreSQL, MongoDB, and more — always keeping up with modern stacks.',
  },
  {
    q: 'Do you offer post-launch support?',
    a: 'Yes — bug fixes, performance monitoring, security updates, feature additions, and scaling support. Long-term partnerships are our priority.',
  },
  {
    q: 'How do you ensure app security?',
    a: 'We follow OWASP standards, implement secure auth, encrypted storage, code reviews, and conduct full security audits before deployment.',
  },
  {
    q: 'Can you modernize legacy systems?',
    a: 'Absolutely. We audit your codebase, identify technical debt, and incrementally migrate or refactor with minimal business disruption.',
  },
  {
    q: 'What is your pricing model?',
    a: 'Fixed-price, time-and-material, or dedicated team retainers — depending on your scope and timeline. Transparent quotes after discovery.',
  },
  {
    q: 'How do we get started?',
    a: 'Fill out the contact form or email contact@netrovatech.com. We schedule a free discovery call and send a proposal within 48 hours.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative overflow-hidden py-16 lg:py-20">
      <div className="orb w-64 h-64 bg-emerald-400 bottom-0 left-0 opacity-8" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="section-label mx-auto mb-4">
            <HelpCircle className="w-3 h-3" /> FAQ
          </div>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-3">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-slate-400 text-base max-w-xl mx-auto">
            Common questions about our services, process, and engagement models.
          </p>
        </div>

        {/* 2-column FAQ grid */}
        <div className="grid lg:grid-cols-2 gap-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'border-sky-400/25' : ''}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left"
              >
                <span className={`font-medium text-sm leading-snug transition-colors ${openIndex === index ? 'text-sky-300' : 'text-white'}`}>
                  {faq.q}
                </span>
                <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${openIndex === index ? 'bg-sky-400/15 text-sky-400' : 'bg-white/5 text-slate-400'}`}>
                  {openIndex === index ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </div>
              </button>
              <div className={`faq-answer ${openIndex === index ? 'open' : ''}`}>
                <div className="px-5 pb-4">
                  <div className="divider mb-3" />
                  <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}