import { useState } from 'react';
import { Send, CheckCircle, Loader, Award, User, Mail, Phone, Briefcase, Link, Zap, Plus, Minus } from 'lucide-react';
import { supabase } from '../lib/supabase';

const positions = [
  { value: 'frontend-intern',  label: 'Frontend Developer',  level: 'Internship' },
  { value: 'backend-intern',   label: 'Backend Developer',   level: 'Internship' },
  { value: 'fullstack-intern', label: 'Full Stack Developer', level: 'Internship' },
  { value: 'ui-ux-intern',     label: 'UI/UX Designer',      level: 'Internship' },
  { value: 'frontend-jr',      label: 'Frontend Developer',  level: 'Junior' },
  { value: 'backend-jr',       label: 'Backend Developer',   level: 'Junior' },
  { value: 'devops-jr',        label: 'DevOps Engineer',     level: 'Junior' },
  { value: 'ml-jr',            label: 'ML Engineer',         level: 'Junior' },
];

const experienceLevels = [
  { value: 'fresher', label: 'Fresher',   sub: '0–1 years' },
  { value: 'junior',  label: 'Junior',    sub: '1–2 years' },
  { value: 'mid',     label: 'Mid-level', sub: '2–5 years' },
  { value: 'senior',  label: 'Senior',    sub: '5+ years' },
];

const perks = ['Competitive Pay', 'Remote-First', 'Mentorship', 'Fast Growth', 'Ownership', 'Flexible Hours'];

const faqs = [
  { q: 'What roles are you hiring for?', a: 'Frontend, backend, full-stack, UI/UX, DevOps, and ML engineering — both internship and junior levels.' },
  { q: 'Is the role remote or on-site?', a: 'Remote-first. Most roles are fully remote with optional co-working in Tuticorin, Tamil Nadu.' },
  { q: 'What is the selection process?', a: 'Resume screening → technical assignment → 2 interview rounds → offer. Typically 1–2 weeks end to end.' },
];

const inputBase = `w-full bg-transparent border-0 border-b-2 border-white/10 px-0 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-sky-400 transition-all duration-300`;

function Field({ label, icon, accent = 'sky', children }: { label: string; icon: React.ReactNode; accent?: string; children: React.ReactNode }) {
  return (
    <div className="group relative field-underline">
      <div className="flex items-center gap-2 mb-1">
        <span className={`text-${accent}-400/60 group-focus-within:text-${accent}-400 transition-colors duration-300`}>{icon}</span>
        <label className="text-xs font-semibold uppercase tracking-widest text-slate-500 group-focus-within:text-sky-400 transition-colors duration-300">{label}</label>
      </div>
      {children}
    </div>
  );
}

export default function Careers() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', position: '', experience: '', resume: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [step, setStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.position) return;
    setStatus('loading');
    const { error } = await supabase.from('career_applications').insert({
      name: form.name, email: form.email, phone: form.phone,
      position: form.position, experience: form.experience || null, resume_link: form.resume || null,
    });
    setStatus(error ? 'error' : 'success');
    if (!error) setForm({ name: '', email: '', phone: '', position: '', experience: '', resume: '' });
  };

  const steps = [
    { label: 'You',      icon: <User className="w-3.5 h-3.5" /> },
    { label: 'Role',     icon: <Briefcase className="w-3.5 h-3.5" /> },
    { label: 'Links',    icon: <Link className="w-3.5 h-3.5" /> },
  ];

  // Group positions by level
  const internships = positions.filter(p => p.level === 'Internship');
  const juniors     = positions.filter(p => p.level === 'Junior');

  return (
    <section id="careers" className="section-padding relative overflow-hidden">
      <style>{`
        .solid-card { background: #0d1117; border: 1px solid rgba(255,255,255,0.08); transition: border-color 0.3s ease; }
        .solid-card:hover { border-color: rgba(56,189,248,0.25); }
        .career-glow { box-shadow: 0 0 80px -20px rgba(99,102,241,0.15), 0 0 40px -10px rgba(20,184,166,0.1); }
        .field-underline { position: relative; }
        .field-underline::after { content:''; position:absolute; bottom:0; left:0; width:0; height:2px; background:linear-gradient(90deg,#38bdf8,#34d399); transition:width 0.4s ease; }
        .field-underline:focus-within::after { width:100%; }
        input:focus, textarea:focus, select:focus { box-shadow: none !important; }
        .pill { cursor:pointer; transition:all 0.2s ease; }
        .pill:hover { transform:translateY(-2px); }
        .faq-body { max-height:0; overflow:hidden; transition:max-height 0.35s ease; }
        .faq-body.open { max-height:200px; }
      `}</style>

      <div className="orb w-[500px] h-[500px] bg-indigo-600 -top-40 -left-40   opacity-[0.06]" />
      <div className="orb w-[400px] h-[400px] bg-teal-500  -bottom-32 -right-32 opacity-[0.06]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-label mx-auto mb-6">
            <Award className="w-3 h-3" /> Join Our Team
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            We're Hiring <span className="gradient-text">Talented People</span>
          </h2>
          <p className="text-slate-400 text-base max-w-lg mx-auto">
            Be part of a high-growth studio building innovative digital products with a remote-first culture.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">

          {/* ── Left: Application Form ── */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <div className="solid-card career-glow rounded-3xl p-16 text-center flex flex-col items-center">
                <div className="relative mb-8">
                  <div className="w-24 h-24 rounded-full bg-emerald-400/10 flex items-center justify-center">
                    <CheckCircle className="w-12 h-12 text-emerald-400" />
                  </div>
                  <div className="absolute inset-0 rounded-full animate-ping bg-emerald-400/10" style={{ animationDuration: '2s' }} />
                </div>
                <h3 className="text-white text-3xl font-bold mb-3">Application Sent! 🚀</h3>
                <p className="text-slate-400 max-w-sm mb-8">We'll review your profile and reach out within 5–7 business days.</p>
                <button onClick={() => { setStatus('idle'); setStep(0); }} className="btn-outline px-8 py-3 rounded-xl text-sm font-semibold">
                  Submit Another
                </button>
              </div>
            ) : (
              <div className="solid-card career-glow rounded-3xl overflow-hidden">

                {/* Step tabs */}
                <div className="flex border-b border-white/5">
                  {steps.map((s, i) => (
                    <button key={i} onClick={() => i < step + 1 && setStep(i)}
                      className={`flex-1 flex items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-widest transition-all duration-300 relative
                        ${step === i ? 'text-sky-400 bg-sky-400/5' : i < step ? 'text-emerald-400 bg-emerald-400/5 cursor-pointer' : 'text-slate-600 cursor-default'}`}>
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border transition-all duration-300
                        ${step === i ? 'border-sky-400 bg-sky-400/15 text-sky-400' : i < step ? 'border-emerald-400 bg-emerald-400/15 text-emerald-400' : 'border-white/10 text-slate-600'}`}>
                        {i < step ? '✓' : i + 1}
                      </span>
                      {s.label}
                      {step === i && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-sky-400 to-emerald-400" />}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="p-8 lg:p-10">

                    {/* Step 0: Personal */}
                    {step === 0 && (
                      <div className="space-y-8 animate-fade-up">
                        <div>
                          <h3 className="text-white text-xl font-bold">Who are you?</h3>
                          <p className="text-slate-500 text-sm mt-1">Start with your basic details.</p>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-8">
                          <Field label="Full Name *" icon={<User className="w-3.5 h-3.5" />}>
                            <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required className={inputBase} />
                          </Field>
                          <Field label="Email Address *" icon={<Mail className="w-3.5 h-3.5" />} accent="emerald">
                            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required className={inputBase} />
                          </Field>
                        </div>
                        <Field label="Phone Number *" icon={<Phone className="w-3.5 h-3.5" />} accent="violet">
                          <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required className={inputBase} />
                        </Field>
                        <button type="button" onClick={() => setStep(1)} disabled={!form.name || !form.email || !form.phone}
                          className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-white font-semibold rounded-2xl disabled:opacity-40 disabled:cursor-not-allowed">
                          Continue <span className="text-lg">→</span>
                        </button>
                      </div>
                    )}

                    {/* Step 1: Role */}
                    {step === 1 && (
                      <div className="space-y-8 animate-fade-up">
                        <div>
                          <h3 className="text-white text-xl font-bold">What's your role?</h3>
                          <p className="text-slate-500 text-sm mt-1">Pick the position and your experience level.</p>
                        </div>

                        {/* Experience pills */}
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
                            <Zap className="w-3.5 h-3.5 text-amber-400/60" /> Experience Level
                          </p>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {experienceLevels.map(e => (
                              <button type="button" key={e.value}
                                onClick={() => setForm(f => ({ ...f, experience: e.value }))}
                                className={`pill rounded-2xl p-3 border text-left transition-all
                                  ${form.experience === e.value
                                    ? 'bg-amber-400/10 border-amber-400/40 text-amber-300'
                                    : 'bg-white/3 border-white/10 text-slate-400 hover:border-white/20'}`}>
                                <div className="text-sm font-bold">{e.label}</div>
                                <div className="text-xs opacity-60 mt-0.5">{e.sub}</div>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Position pills by group */}
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
                            <Briefcase className="w-3.5 h-3.5 text-sky-400/60" /> Internship Roles
                          </p>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {internships.map(p => (
                              <button type="button" key={p.value}
                                onClick={() => setForm(f => ({ ...f, position: p.value }))}
                                className={`pill px-4 py-2 rounded-full text-xs font-semibold border transition-all
                                  ${form.position === p.value
                                    ? 'bg-sky-400/15 border-sky-400/50 text-sky-300'
                                    : 'bg-white/3 border-white/10 text-slate-400 hover:border-white/20'}`}>
                                {p.label}
                              </button>
                            ))}
                          </div>
                          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
                            <Briefcase className="w-3.5 h-3.5 text-emerald-400/60" /> Junior Roles
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {juniors.map(p => (
                              <button type="button" key={p.value}
                                onClick={() => setForm(f => ({ ...f, position: p.value }))}
                                className={`pill px-4 py-2 rounded-full text-xs font-semibold border transition-all
                                  ${form.position === p.value
                                    ? 'bg-emerald-400/15 border-emerald-400/50 text-emerald-300'
                                    : 'bg-white/3 border-white/10 text-slate-400 hover:border-white/20'}`}>
                                {p.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <button type="button" onClick={() => setStep(0)} className="btn-outline flex-1 py-4 font-semibold rounded-2xl">← Back</button>
                          <button type="button" onClick={() => setStep(2)} disabled={!form.position}
                            className="btn-primary flex-[2] flex items-center justify-center gap-2 py-4 text-white font-semibold rounded-2xl disabled:opacity-40 disabled:cursor-not-allowed">
                            Almost There <span className="text-lg">→</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Resume link */}
                    {step === 2 && (
                      <div className="space-y-8 animate-fade-up">
                        <div>
                          <h3 className="text-white text-xl font-bold">Share your work</h3>
                          <p className="text-slate-500 text-sm mt-1">A resume or portfolio link helps us know you better.</p>
                        </div>

                        {/* Summary */}
                        <div className="flex flex-wrap gap-2 p-4 rounded-2xl bg-white/3 border border-white/8">
                          {form.position && (
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-400/10 border border-sky-400/20 text-sky-300">
                              {positions.find(p => p.value === form.position)?.label} · {positions.find(p => p.value === form.position)?.level}
                            </span>
                          )}
                          {form.experience && (
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/10 border border-amber-400/20 text-amber-300">
                              {experienceLevels.find(e => e.value === form.experience)?.label}
                            </span>
                          )}
                        </div>

                        <Field label="Resume / Portfolio Link" icon={<Link className="w-3.5 h-3.5" />} accent="violet">
                          <input type="url" name="resume" value={form.resume} onChange={handleChange}
                            placeholder="Google Drive, LinkedIn, or portfolio URL" className={inputBase} />
                        </Field>

                        {status === 'error' && (
                          <div className="flex items-center gap-3 p-4 rounded-xl bg-rose-400/10 border border-rose-400/20">
                            <span className="text-rose-400 text-sm">⚠ Submission failed. Please try again.</span>
                          </div>
                        )}

                        <div className="flex gap-3">
                          <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1 py-4 font-semibold rounded-2xl">← Back</button>
                          <button type="submit" disabled={status === 'loading'}
                            className="btn-primary flex-[2] flex items-center justify-center gap-2 py-4 text-white font-semibold rounded-2xl disabled:opacity-50">
                            {status === 'loading'
                              ? <><Loader className="w-5 h-5 animate-spin" /> Submitting...</>
                              : <><Send className="w-5 h-5" /> Submit Application</>}
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                </form>
              </div>
            )}
          </div>

          {/* ── Right: FAQ + Perks ── */}
          <div className="lg:col-span-2 space-y-5">

            {/* Perks */}
            <div className="solid-card rounded-3xl p-6 space-y-4">
              <h3 className="text-white font-bold text-sm uppercase tracking-widest">What We Offer</h3>
              <div className="flex flex-wrap gap-2">
                {perks.map(p => (
                  <span key={p} className="text-xs font-semibold px-3 py-1.5 rounded-full text-sky-300"
                    style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.18)' }}>
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="solid-card rounded-3xl p-6 space-y-3">
              <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Quick Answers</h3>
              {faqs.map((faq, i) => (
                <div key={i} className="rounded-2xl border border-white/8 overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-white/[0.03] transition-colors">
                    <span className={`text-sm font-medium transition-colors ${openFaq === i ? 'text-sky-400' : 'text-white'}`}>{faq.q}</span>
                    {openFaq === i
                      ? <Minus className="w-4 h-4 text-sky-400 shrink-0" />
                      : <Plus className="w-4 h-4 text-slate-500 shrink-0" />}
                  </button>
                  <div className={`faq-body ${openFaq === i ? 'open' : ''}`}>
                    <p className="px-4 pb-4 text-slate-400 text-xs leading-relaxed border-t border-white/5 pt-3">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}