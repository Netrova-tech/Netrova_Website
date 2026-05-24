import { useState, useRef } from 'react';
import { Send, CheckCircle, Loader, MessageSquare, User, Mail, Phone, Building2, Briefcase, Clock, Zap, HeartHandshake } from 'lucide-react';
import { supabase } from '../lib/supabase';

const services = [
  'Web Development', 'Full Stack Development', 'UI/UX Design',
  'AI & Automation', 'Cloud & DevOps', 'Mobile Applications',
  'E-Commerce Solutions', 'Software Consulting',
];
const timelines = ['ASAP', '1–3 months', '3–6 months', '6+ months'];
const projectTypes = ['New Project', 'Existing Project / Enhancement', 'Bug Fix / Maintenance', 'Consultation Only'];
const contactMethods = ['Email', 'Phone Call', 'WhatsApp', 'Video Call'];
const hearAboutUs = ['Google Search', 'LinkedIn', 'Referral', 'Social Media', 'GitHub', 'Other'];

const inputBase = `w-full bg-transparent border-0 border-b-2 border-white/10 px-0 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-sky-400 transition-all duration-300 peer`;
const selectBase = `w-full bg-transparent border-0 border-b-2 border-white/10 px-0 py-3 text-white text-sm focus:outline-none focus:border-sky-400 transition-all duration-300 appearance-none cursor-pointer`;
const labelBase = `block text-xs font-semibold uppercase tracking-widest mb-1 transition-colors duration-300`;

type FieldIcon = React.ReactNode;
function Field({ label, icon, children, accent = 'sky' }: { label: string; icon: FieldIcon; children: React.ReactNode; accent?: string }) {
  return (
    <div className="group relative">
      <div className="flex items-center gap-2 mb-1">
        <span className={`text-${accent}-400/60 group-focus-within:text-${accent}-400 transition-colors duration-300`}>{icon}</span>
        <label className={`${labelBase} text-slate-500 group-focus-within:text-${accent}-400`}>{label}</label>
      </div>
      {children}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '',
    service: '', timeline: '', projectType: '',
    preferredContact: '', heardFrom: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [step, setStep] = useState(0); // 0 = personal, 1 = project, 2 = message

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('loading');
    const { error } = await supabase.from('contact_submissions').insert({
      name: form.name, email: form.email,
      company: form.company || null, service: form.service || null, message: form.message,
    });
    setStatus(error ? 'error' : 'success');
    if (!error) setForm({ name: '', email: '', phone: '', company: '', service: '', timeline: '', projectType: '', preferredContact: '', heardFrom: '', message: '' });
  };

  const steps = [
    { label: 'You', icon: <User className="w-3.5 h-3.5" /> },
    { label: 'Project', icon: <Briefcase className="w-3.5 h-3.5" /> },
    { label: 'Details', icon: <MessageSquare className="w-3.5 h-3.5" /> },
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <style>{`
        .solid-card { background: #0d1117; border: 1px solid rgba(255,255,255,0.08); transition: border-color 0.3s ease; }
        .solid-card:hover { border-color: rgba(56,189,248,0.25); }
        .contact-glow { box-shadow: 0 0 80px -20px rgba(56,189,248,0.15), 0 0 40px -10px rgba(52,211,153,0.1); }
        .step-line::after { content:''; position:absolute; top:50%; left:100%; width:100%; height:1px; background:linear-gradient(90deg,rgba(56,189,248,0.3),transparent); }
        select option { background:#0f172a; color:#e2e8f0; }
        .field-underline { position:relative; }
        .field-underline::after { content:''; position:absolute; bottom:0; left:0; width:0; height:2px; background:linear-gradient(90deg,#38bdf8,#34d399); transition:width 0.4s ease; }
        .field-underline:focus-within::after { width:100%; }
        input:focus, textarea:focus, select:focus { box-shadow: none !important; }
        .tag-pill { cursor:pointer; transition:all 0.2s ease; }
        .tag-pill:hover { transform:translateY(-2px); }
      `}</style>

      {/* Orbs */}
      <div className="orb w-[500px] h-[500px] bg-sky-400 -top-40 -right-40 opacity-[0.06]" />
      <div className="orb w-[400px] h-[400px] bg-emerald-400 -bottom-32 -left-32 opacity-[0.06]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-label mx-auto mb-6">
            <MessageSquare className="w-3 h-3" /> Get In Touch
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Let's Build Something <span className="gradient-text">Great</span>
          </h2>
          <p className="text-slate-400 text-base max-w-lg mx-auto">
            Tell us about your project — we'll get back within 24 hours.
          </p>
        </div>

        {status === 'success' ? (
          <div className="solid-card contact-glow rounded-3xl p-16 text-center flex flex-col items-center">
            <div className="relative mb-8">
              <div className="w-24 h-24 rounded-full bg-emerald-400/10 flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-emerald-400" />
              </div>
              <div className="absolute inset-0 rounded-full animate-ping bg-emerald-400/10" style={{ animationDuration: '2s' }} />
            </div>
            <h3 className="text-white text-3xl font-bold mb-3">Message Sent! 🎉</h3>
            <p className="text-slate-400 max-w-sm mb-8">Our team will review your project and reach out within 24 hours.</p>
            <button onClick={() => { setStatus('idle'); setStep(0); }} className="btn-outline px-8 py-3 rounded-xl text-sm font-semibold">
              Send Another Message
            </button>
          </div>
        ) : (
          <div className="solid-card contact-glow rounded-3xl overflow-hidden">

            {/* Step progress bar */}
            <div className="flex border-b border-white/5">
              {steps.map((s, i) => (
                <button
                  key={i}
                  onClick={() => i < step + 1 && setStep(i)}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-widest transition-all duration-300 relative
                    ${step === i ? 'text-sky-400 bg-sky-400/5' : i < step ? 'text-emerald-400 bg-emerald-400/5 cursor-pointer' : 'text-slate-600 cursor-default'}`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border transition-all duration-300
                    ${step === i ? 'border-sky-400 bg-sky-400/15 text-sky-400' : i < step ? 'border-emerald-400 bg-emerald-400/15 text-emerald-400' : 'border-white/10 text-slate-600'}`}>
                    {i < step ? '✓' : i + 1}
                  </span>
                  {s.label}
                  {/* active underline */}
                  {step === i && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-sky-400 to-emerald-400" />}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="p-8 lg:p-12">

                {/* ── Step 0: Personal Info ── */}
                {step === 0 && (
                  <div className="space-y-8 animate-fade-up">
                    <div className="mb-2">
                      <h3 className="text-white text-xl font-bold">Who are you?</h3>
                      <p className="text-slate-500 text-sm mt-1">Let's start with the basics.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-8">
                      <div className="field-underline">
                        <Field label="Full Name *" icon={<User className="w-3.5 h-3.5" />}>
                          <input type="text" name="name" value={form.name} onChange={handleChange}
                            placeholder="John Doe" required className={inputBase} />
                        </Field>
                      </div>
                      <div className="field-underline">
                        <Field label="Email Address *" icon={<Mail className="w-3.5 h-3.5" />} accent="emerald">
                          <input type="email" name="email" value={form.email} onChange={handleChange}
                            placeholder="john@company.com" required className={inputBase} />
                        </Field>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-8">
                      <div className="field-underline">
                        <Field label="Phone" icon={<Phone className="w-3.5 h-3.5" />} accent="violet">
                          <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                            placeholder="+91 XXXXX XXXXX" className={inputBase} />
                        </Field>
                      </div>
                      <div className="field-underline">
                        <Field label="Company" icon={<Building2 className="w-3.5 h-3.5" />} accent="amber">
                          <input type="text" name="company" value={form.company} onChange={handleChange}
                            placeholder="Your Company" className={inputBase} />
                        </Field>
                      </div>
                    </div>

                    {/* How did you hear */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
                        <HeartHandshake className="w-3.5 h-3.5 text-pink-400/60" /> How did you hear about us?
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {hearAboutUs.map(h => (
                          <button type="button" key={h} onClick={() => setForm(f => ({ ...f, heardFrom: h }))}
                            className={`tag-pill px-4 py-2 rounded-full text-xs font-semibold border transition-all
                              ${form.heardFrom === h
                                ? 'bg-sky-400/15 border-sky-400/50 text-sky-300'
                                : 'bg-white/3 border-white/10 text-slate-400 hover:border-white/20'}`}>
                            {h}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button type="button" onClick={() => setStep(1)}
                      disabled={!form.name || !form.email}
                      className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-white font-semibold rounded-2xl disabled:opacity-40 disabled:cursor-not-allowed">
                      Continue to Project Details <span className="text-lg">→</span>
                    </button>
                  </div>
                )}

                {/* ── Step 1: Project Info ── */}
                {step === 1 && (
                  <div className="space-y-8 animate-fade-up">
                    <div className="mb-2">
                      <h3 className="text-white text-xl font-bold">Tell us about your project</h3>
                      <p className="text-slate-500 text-sm mt-1">Help us understand what you need.</p>
                    </div>

                    {/* Service pills */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
                        <Briefcase className="w-3.5 h-3.5 text-sky-400/60" /> Service Needed
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {services.map(s => (
                          <button type="button" key={s} onClick={() => setForm(f => ({ ...f, service: s }))}
                            className={`tag-pill px-4 py-2 rounded-full text-xs font-semibold border transition-all
                              ${form.service === s
                                ? 'bg-sky-400/15 border-sky-400/50 text-sky-300'
                                : 'bg-white/3 border-white/10 text-slate-400 hover:border-white/20'}`}>
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Project type pills */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
                        <Zap className="w-3.5 h-3.5 text-emerald-400/60" /> Project Type
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {projectTypes.map(t => (
                          <button type="button" key={t} onClick={() => setForm(f => ({ ...f, projectType: t }))}
                            className={`tag-pill px-4 py-2 rounded-full text-xs font-semibold border transition-all
                              ${form.projectType === t
                                ? 'bg-emerald-400/15 border-emerald-400/50 text-emerald-300'
                                : 'bg-white/3 border-white/10 text-slate-400 hover:border-white/20'}`}>
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Timeline pills */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-violet-400/60" /> Timeline
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {timelines.map(t => (
                          <button type="button" key={t} onClick={() => setForm(f => ({ ...f, timeline: t }))}
                            className={`tag-pill px-4 py-2 rounded-full text-xs font-semibold border transition-all
                              ${form.timeline === t
                                ? 'bg-violet-400/15 border-violet-400/50 text-violet-300'
                                : 'bg-white/3 border-white/10 text-slate-400 hover:border-white/20'}`}>
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Preferred contact */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-amber-400/60" /> Preferred Contact
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {contactMethods.map(m => (
                          <button type="button" key={m} onClick={() => setForm(f => ({ ...f, preferredContact: m }))}
                            className={`tag-pill px-4 py-2 rounded-full text-xs font-semibold border transition-all
                              ${form.preferredContact === m
                                ? 'bg-amber-400/15 border-amber-400/50 text-amber-300'
                                : 'bg-white/3 border-white/10 text-slate-400 hover:border-white/20'}`}>
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button type="button" onClick={() => setStep(0)}
                        className="btn-outline flex-1 py-4 font-semibold rounded-2xl">
                        ← Back
                      </button>
                      <button type="button" onClick={() => setStep(2)}
                        className="btn-primary flex-[2] flex items-center justify-center gap-2 py-4 text-white font-semibold rounded-2xl">
                        Almost There <span className="text-lg">→</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* ── Step 2: Message ── */}
                {step === 2 && (
                  <div className="space-y-8 animate-fade-up">
                    <div className="mb-2">
                      <h3 className="text-white text-xl font-bold">Describe your project</h3>
                      <p className="text-slate-500 text-sm mt-1">The more detail, the better we can help.</p>
                    </div>

                    {/* Summary pills */}
                    <div className="flex flex-wrap gap-2 p-4 rounded-2xl bg-white/3 border border-white/8">
                      {[form.service, form.projectType, form.timeline].filter(Boolean).map(v => (
                        <span key={v} className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-400/10 border border-sky-400/20 text-sky-300">{v}</span>
                      ))}
                      {!form.service && !form.projectType && !form.timeline && (
                        <span className="text-slate-600 text-xs">No project details selected yet</span>
                      )}
                    </div>

                    <div className="field-underline">
                      <Field label="Project Details *" icon={<MessageSquare className="w-3.5 h-3.5" />}>
                        <textarea name="message" value={form.message} onChange={handleChange}
                          placeholder="Tell us about your project, goals, challenges, and any specific requirements..."
                          required rows={6}
                          className="w-full bg-transparent border-0 border-b-2 border-white/10 px-0 py-3 text-white placeholder-slate-600 text-sm resize-none focus:outline-none focus:border-sky-400 transition-all duration-300" />
                      </Field>
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-3 p-4 rounded-xl bg-rose-400/10 border border-rose-400/20">
                        <span className="text-rose-400 text-sm">⚠ Something went wrong. Please try again.</span>
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button type="button" onClick={() => setStep(1)}
                        className="btn-outline flex-1 py-4 font-semibold rounded-2xl">
                        ← Back
                      </button>
                      <button type="submit" disabled={status === 'loading' || !form.message}
                        className="btn-primary flex-[2] flex items-center justify-center gap-2 py-4 text-white font-semibold rounded-2xl disabled:opacity-50">
                        {status === 'loading'
                          ? <><Loader className="w-5 h-5 animate-spin" /> Sending...</>
                          : <><Send className="w-5 h-5" /> Send Message</>}
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}