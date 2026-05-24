import { useState } from 'react';
import { Mail, MapPin, Github, Linkedin, Twitter, X, Shield, FileText } from 'lucide-react';

const privacyContent = {
  title: 'Privacy Policy',
  icon: Shield,
  accent: 'sky',
  updated: 'Last updated: May 2026',
  sections: [
    {
      heading: 'Information We Collect',
      body: 'We collect information you provide directly — such as your name, email, phone, and project details when you fill out our contact or application forms. We also collect basic usage data like page visits and browser type to improve our website experience.',
    },
    {
      heading: 'How We Use Your Data',
      body: 'Your information is used solely to respond to your inquiries, process applications, and improve our services. We do not sell, rent, or share your personal data with third parties for marketing purposes.',
    },
    {
      heading: 'Data Storage & Security',
      body: 'All data is stored securely using industry-standard encryption. We use Supabase for database management with row-level security policies. Your data is retained only as long as necessary to fulfill the purpose it was collected for.',
    },
    {
      heading: 'Cookies',
      body: 'We use minimal, essential cookies to ensure the website functions correctly. No tracking or advertising cookies are used. You can disable cookies in your browser settings without affecting core site functionality.',
    },
    {
      heading: 'Your Rights',
      body: 'You have the right to request access to, correction of, or deletion of your personal data at any time. Contact us at solutionnetra@gmail.com and we will respond within 7 business days.',
    },
    {
      heading: 'Contact',
      body: 'For any privacy-related questions, reach us at solutionnetra@gmail.com or write to us at Tuticorin, Tamil Nadu.',
    },
  ],
};

const termsContent = {
  title: 'Terms of Service',
  icon: FileText,
  accent: 'emerald',
  updated: 'Last updated: May 2026',
  sections: [
    {
      heading: 'Acceptance of Terms',
      body: 'By accessing or using the Netrova Technologies website or services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our services.',
    },
    {
      heading: 'Services',
      body: 'Netrova Technologies provides web development, design, AI automation, and software consulting services. The scope, timeline, and deliverables of each project are defined in a separate Statement of Work or proposal agreed upon by both parties.',
    },
    {
      heading: 'Intellectual Property',
      body: 'Upon full payment, clients receive full ownership of the custom code and assets created for their project. We retain the right to showcase completed work in our portfolio unless explicitly agreed otherwise in writing.',
    },
    {
      heading: 'Payment Terms',
      body: 'Payment schedules are outlined per project agreement. Typically a 50% advance is required before work begins. Late payments may result in project pauses. All fees are non-refundable once work has commenced.',
    },
    {
      heading: 'Limitation of Liability',
      body: 'Netrova Technologies is not liable for indirect, incidental, or consequential damages arising from the use of our services. Our total liability shall not exceed the amount paid for the specific service in question.',
    },
    {
      heading: 'Governing Law',
      body: 'These terms are governed by the laws of Tamil Nadu, India. Any disputes shall be subject to the exclusive jurisdiction of the courts located in Tuticorin, Tamil Nadu.',
    },
  ],
};

function LegalDrawer({ content, onClose }: { content: typeof privacyContent; onClose: () => void }) {
  const Icon = content.icon;
  const isPrivacy = content.accent === 'sky';

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        style={{ animation: 'fadeIn 0.2s ease' }}
      />

      {/* Drawer */}
      <div
        className="fixed bottom-0 right-0 z-50 h-full w-full sm:w-[480px] flex flex-col"
        style={{ animation: 'slideIn 0.35s cubic-bezier(0.32,0.72,0,1)' }}
      >
        <style>{`
          @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
          @keyframes slideIn { from { transform:translateX(100%) } to { transform:translateX(0) } }
          .drawer-scroll::-webkit-scrollbar { width: 4px; }
          .drawer-scroll::-webkit-scrollbar-track { background: transparent; }
          .drawer-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius:4px; }
        `}</style>

        {/* Drawer inner */}
        <div className="flex flex-col h-full" style={{ background: '#0a0f1a', borderLeft: '1px solid rgba(255,255,255,0.08)' }}>

          {/* Header */}
          <div className="relative px-7 pt-8 pb-6 shrink-0"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            {/* Top gradient strip */}
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t"
              style={{ background: isPrivacy ? 'linear-gradient(90deg,#38bdf8,#34d399)' : 'linear-gradient(90deg,#34d399,#38bdf8)' }} />

            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: isPrivacy ? 'rgba(56,189,248,0.1)' : 'rgba(52,211,153,0.1)', border: `1px solid ${isPrivacy ? 'rgba(56,189,248,0.25)' : 'rgba(52,211,153,0.25)'}` }}>
                  <Icon className={`w-5 h-5 ${isPrivacy ? 'text-sky-400' : 'text-emerald-400'}`} />
                </div>
                <div>
                  <h2 className="text-white text-xl font-bold font-display">{content.title}</h2>
                  <p className="text-slate-500 text-xs mt-0.5">{content.updated}</p>
                </div>
              </div>
              <button onClick={onClose}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/8 transition-all shrink-0 mt-0.5">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto drawer-scroll px-7 py-6 space-y-6">
            {content.sections.map((s, i) => (
              <div key={i} className="group">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${isPrivacy ? 'bg-sky-400' : 'bg-emerald-400'}`} />
                  <h3 className="text-white text-sm font-bold">{s.heading}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed pl-[18px]">{s.body}</p>
                {i < content.sections.length - 1 && (
                  <div className="mt-6 h-px" style={{ background: 'linear-gradient(90deg,rgba(255,255,255,0.05),transparent)' }} />
                )}
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="px-7 py-5 shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="text-slate-600 text-xs text-center">
              Questions? <a href="mailto:solutionnetra@gmail.com" className={`${isPrivacy ? 'text-sky-400' : 'text-emerald-400'} hover:underline`}>solutionnetra@gmail.com</a>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [drawer, setDrawer] = useState<'privacy' | 'terms' | null>(null);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <footer className="relative border-t border-white/6 overflow-hidden">
        <div className="orb w-80 h-80 bg-sky-500 -bottom-40 left-1/4 opacity-6" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* CTA Banner */}
          <div className="py-16">
            <div className="glass rounded-3xl p-8 lg:p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-500/5 via-transparent to-emerald-500/5 rounded-3xl" />
              <div className="relative z-10">
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
                  Ready to Build Something <span className="gradient-text">Exceptional?</span>
                </h2>
                <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
                  Let's partner to create digital products that make a real impact in your industry.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={() => scrollTo('#contact')} className="btn-primary px-8 py-4 text-white font-semibold rounded-2xl text-base">
                    Start Your Project
                  </button>
                  <a href="mailto:solutionnetra@gmail.com"
                    className="btn-outline flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded-2xl text-base">
                    <Mail className="w-5 h-5" /> Email Us Directly
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Footer main */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <button onClick={() => scrollTo('#home')} className="flex items-center gap-3 mb-5 group">
                <div style={{position:'relative',width:'40px',height:'40px',borderRadius:'12px',background:'linear-gradient(135deg,#0ea5e9,#06b6d4,#10b981)',padding:'2px',boxShadow:'0 0 16px rgba(14,165,233,0.35)',flexShrink:0}}>
                  <div style={{width:'100%',height:'100%',borderRadius:'10px',background:'#0a0f1a',overflow:'hidden'}}>
                    <img src="/portfolio/image.png" alt="Netrova logo" style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'10px'}}/>
                  </div>
                </div>
                <div className="flex items-end gap-0.5">
                  <span style={{fontSize:'20px',fontWeight:900,background:'linear-gradient(135deg,#38bdf8,#06b6d4,#34d399)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',letterSpacing:'-0.5px'}}>N</span>
                  <span style={{fontSize:'20px',fontWeight:800,color:'#f1f5f9',letterSpacing:'-0.5px'}}>etrova</span>
                  <span style={{width:'5px',height:'5px',borderRadius:'50%',background:'linear-gradient(135deg,#38bdf8,#34d399)',boxShadow:'0 0 6px rgba(56,189,248,0.8)',marginLeft:'1px',marginBottom:'13px',flexShrink:0,display:'inline-block'}}/>
                </div>
              </button>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Delivering award-winning digital solutions that drive real business impact for companies worldwide.
              </p>
              <div className="flex gap-3">
                <a href="https://www.linkedin.com/company/netrova-technologies/posts/?feedView=all" target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-sky-400 hover:border-sky-400/30 transition-all duration-200">
                  <Linkedin className="w-4 h-4" />
                </a>
                <button onClick={() => scrollTo('#contact')}
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-sky-400 hover:border-sky-400/30 transition-all duration-200"
                  title="Contact us">
                  <Github className="w-4 h-4" />
                </button>
                <button onClick={() => scrollTo('#contact')}
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-sky-400 hover:border-sky-400/30 transition-all duration-200"
                  title="Contact us">
                  <Twitter className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Services</h4>
              <ul className="space-y-3">
                {['Web Development', 'Full Stack Development', 'UI/UX Design', 'AI & Automation', 'Cloud & DevOps', 'E-Commerce Solutions'].map(item => (
                  <li key={item}>
                    <button onClick={() => scrollTo('#services')} className="text-slate-400 text-sm hover:text-sky-400 transition-colors text-left">{item}</button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-3">
                {[
                  { label: 'About Us', id: '#about' }, { label: 'Portfolio', id: '#portfolio' },
                  { label: 'Process', id: '#process' }, { label: 'Technologies', id: '#technologies' },
                  { label: 'Testimonials', id: '#testimonials' }, { label: 'FAQ', id: '#faq' },
                ].map(item => (
                  <li key={item.label}>
                    <button onClick={() => scrollTo(item.id)} className="text-slate-400 text-sm hover:text-sky-400 transition-colors text-left">{item.label}</button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                  <a href="mailto:solutionnetra@gmail.com" className="text-slate-400 text-sm hover:text-sky-400 transition-colors">solutionnetra@gmail.com</a>
                </li>
                <li className="flex items-start gap-3">
                  <Linkedin className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                  <a href="https://www.linkedin.com/company/netrova-technologies/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="text-slate-400 text-sm hover:text-sky-400 transition-colors">LinkedIn</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-rose-400 flex-shrink-0 mt-1" />
                  <span className="text-slate-400 text-sm leading-relaxed">
                    Tuticorin, Tamil Nadu
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="divider" />
          <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <p>© {currentYear} Netrova Technologies. All rights reserved.</p>
            <div className="flex gap-6">
              <button
                onClick={() => setDrawer('privacy')}
                className="flex items-center gap-1.5 hover:text-sky-400 transition-colors group"
              >
                <Shield className="w-3.5 h-3.5 group-hover:text-sky-400" />
                Privacy Policy
              </button>
              <button
                onClick={() => setDrawer('terms')}
                className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors group"
              >
                <FileText className="w-3.5 h-3.5 group-hover:text-emerald-400" />
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Drawers */}
      {drawer === 'privacy' && <LegalDrawer content={privacyContent} onClose={() => setDrawer(null)} />}
      {drawer === 'terms'   && <LegalDrawer content={termsContent}  onClose={() => setDrawer(null)} />}
    </>
  );
}