import { useState } from 'react';
import { MessageCircle, Star, Send, CheckCircle, Loader, User, Mail, Tag, Smile } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface FeedbackForm {
  name: string;
  email: string;
  rating: number;
  category: string;
  message: string;
}

const categories = [
  'General Feedback', 'Website Experience', 'Service Quality',
  'Feature Request', 'Bug Report', 'Other',
];

const ratingLabels: Record<number, { label: string; color: string }> = {
  1: { label: 'Poor',      color: 'text-rose-400' },
  2: { label: 'Fair',      color: 'text-orange-400' },
  3: { label: 'Good',      color: 'text-amber-400' },
  4: { label: 'Great',     color: 'text-sky-400' },
  5: { label: 'Excellent', color: 'text-emerald-400' },
};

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

export default function Feedback() {
  const [form, setForm] = useState<FeedbackForm>({ name: '', email: '', rating: 0, category: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [step, setStep] = useState(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('loading');
    const { error } = await supabase.from('feedback_submissions').insert({
      name: form.name, email: form.email,
      rating: form.rating || null, category: form.category || null, message: form.message,
    });
    setStatus(error ? 'error' : 'success');
    if (!error) setForm({ name: '', email: '', rating: 0, category: '', message: '' });
  };

  const steps = [
    { label: 'About You',  icon: <User className="w-3.5 h-3.5" /> },
    { label: 'Your Take',  icon: <Star className="w-3.5 h-3.5" /> },
    { label: 'Message',    icon: <MessageCircle className="w-3.5 h-3.5" /> },
  ];

  return (
    <section id="feedback" className="section-padding relative overflow-hidden">
      <style>{`
        .solid-card { background: #0d1117; border: 1px solid rgba(255,255,255,0.08); transition: border-color 0.3s ease; }
        .solid-card:hover { border-color: rgba(56,189,248,0.25); }
        .fb-glow { box-shadow: 0 0 80px -20px rgba(20,184,166,0.15), 0 0 40px -10px rgba(56,189,248,0.1); }
        .field-underline { position: relative; }
        .field-underline::after { content:''; position:absolute; bottom:0; left:0; width:0; height:2px; background:linear-gradient(90deg,#38bdf8,#34d399); transition:width 0.4s ease; }
        .field-underline:focus-within::after { width:100%; }
        input:focus, textarea:focus, select:focus { box-shadow: none !important; }
        .pill { cursor:pointer; transition:all 0.2s ease; }
        .pill:hover { transform:translateY(-2px); }
        select option { background:#0f172a; color:#e2e8f0; }
      `}</style>

      <div className="orb w-[500px] h-[500px] bg-teal-500  -top-40 -right-40 opacity-[0.06]" />
      <div className="orb w-[400px] h-[400px] bg-sky-400   -bottom-32 -left-32 opacity-[0.06]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-label mx-auto mb-6">
            <MessageCircle className="w-3 h-3" /> We Value Your Input
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Share Your <span className="gradient-text">Feedback</span>
          </h2>
          <p className="text-slate-400 text-base max-w-lg mx-auto">
            Your thoughts help us build better products. Ideas, issues, or compliments — all welcome.
          </p>
        </div>

        {status === 'success' ? (
          <div className="solid-card fb-glow rounded-3xl p-16 text-center flex flex-col items-center max-w-2xl mx-auto">
            <div className="relative mb-8">
              <div className="w-24 h-24 rounded-full bg-emerald-400/10 flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-emerald-400" />
              </div>
              <div className="absolute inset-0 rounded-full animate-ping bg-emerald-400/10" style={{ animationDuration: '2s' }} />
            </div>
            <h3 className="text-white text-3xl font-bold mb-3">Thank You! 🙌</h3>
            <p className="text-slate-400 max-w-sm mb-8">We appreciate your feedback — it directly shapes how we build and improve.</p>
            <button onClick={() => { setStatus('idle'); setStep(0); setForm({ name: '', email: '', rating: 0, category: '', message: '' }); }}
              className="btn-outline px-8 py-3 rounded-xl text-sm font-semibold">
              Send More Feedback
            </button>
          </div>
        ) : (
          <div className="solid-card fb-glow rounded-3xl overflow-hidden max-w-2xl mx-auto">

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
              <div className="p-8 lg:p-12">

                {/* Step 0: About You */}
                {step === 0 && (
                  <div className="space-y-8 animate-fade-up">
                    <div>
                      <h3 className="text-white text-xl font-bold">Who are you?</h3>
                      <p className="text-slate-500 text-sm mt-1">Help us know who's sharing.</p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-8">
                      <Field label="Your Name *" icon={<User className="w-3.5 h-3.5" />}>
                        <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required className={inputBase} />
                      </Field>
                      <Field label="Email Address *" icon={<Mail className="w-3.5 h-3.5" />} accent="emerald">
                        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required className={inputBase} />
                      </Field>
                    </div>
                    <button type="button" onClick={() => setStep(1)} disabled={!form.name || !form.email}
                      className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-white font-semibold rounded-2xl disabled:opacity-40 disabled:cursor-not-allowed">
                      Continue <span className="text-lg">→</span>
                    </button>
                  </div>
                )}

                {/* Step 1: Rating + Category */}
                {step === 1 && (
                  <div className="space-y-8 animate-fade-up">
                    <div>
                      <h3 className="text-white text-xl font-bold">How do you feel?</h3>
                      <p className="text-slate-500 text-sm mt-1">Rate your experience and pick a topic.</p>
                    </div>

                    {/* Star rating */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                        <Star className="w-3.5 h-3.5 text-amber-400/60" /> How would you rate us?
                      </p>
                      <div className="flex items-center gap-3">
                        {[1, 2, 3, 4, 5].map(star => (
                          <button key={star} type="button"
                            onClick={() => setForm(prev => ({ ...prev, rating: star }))}
                            className="transition-all duration-200 hover:scale-125 focus:outline-none">
                            <Star className={`w-10 h-10 transition-all duration-200 ${
                              star <= form.rating ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]' : 'text-white/10 hover:text-amber-400/40'
                            }`} />
                          </button>
                        ))}
                        {form.rating > 0 && (
                          <span className={`ml-2 text-sm font-bold ${ratingLabels[form.rating].color}`}>
                            {ratingLabels[form.rating].label}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Category pills */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
                        <Tag className="w-3.5 h-3.5 text-sky-400/60" /> Feedback Category
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                          <button type="button" key={cat}
                            onClick={() => setForm(f => ({ ...f, category: f.category === cat ? '' : cat }))}
                            className={`pill px-4 py-2 rounded-full text-xs font-semibold border transition-all
                              ${form.category === cat
                                ? 'bg-sky-400/15 border-sky-400/50 text-sky-300'
                                : 'bg-white/3 border-white/10 text-slate-400 hover:border-white/20'}`}>
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button type="button" onClick={() => setStep(0)} className="btn-outline flex-1 py-4 font-semibold rounded-2xl">← Back</button>
                      <button type="button" onClick={() => setStep(2)} className="btn-primary flex-[2] flex items-center justify-center gap-2 py-4 text-white font-semibold rounded-2xl">
                        Almost There <span className="text-lg">→</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Message */}
                {step === 2 && (
                  <div className="space-y-8 animate-fade-up">
                    <div>
                      <h3 className="text-white text-xl font-bold">Tell us more</h3>
                      <p className="text-slate-500 text-sm mt-1">Share your thoughts in detail.</p>
                    </div>

                    {/* Summary */}
                    <div className="flex flex-wrap gap-2 p-4 rounded-2xl bg-white/3 border border-white/8">
                      {form.rating > 0 && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/10 border border-amber-400/20 text-amber-300">
                          {'⭐'.repeat(form.rating)} {ratingLabels[form.rating].label}
                        </span>
                      )}
                      {form.category && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-400/10 border border-sky-400/20 text-sky-300">{form.category}</span>
                      )}
                      {!form.rating && !form.category && <span className="text-slate-600 text-xs">No rating or category selected</span>}
                    </div>

                    <div className="field-underline">
                      <Field label="Your Feedback *" icon={<Smile className="w-3.5 h-3.5" />}>
                        <textarea name="message" value={form.message} onChange={handleChange}
                          placeholder="Share your thoughts, ideas, or concerns in detail..."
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
                      <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1 py-4 font-semibold rounded-2xl">← Back</button>
                      <button type="submit" disabled={status === 'loading' || !form.message}
                        className="btn-primary flex-[2] flex items-center justify-center gap-2 py-4 text-white font-semibold rounded-2xl disabled:opacity-50">
                        {status === 'loading'
                          ? <><Loader className="w-5 h-5 animate-spin" /> Sending...</>
                          : <><Send className="w-5 h-5" /> Send Feedback</>}
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </form>
          </div>
        )}

        <p className="text-center text-slate-600 text-sm mt-8">
          Your feedback directly shapes our product roadmap.
        </p>
      </div>
    </section>
  );
}