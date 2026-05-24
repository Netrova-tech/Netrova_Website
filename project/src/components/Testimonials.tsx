import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rahul Mehta',
    role: 'CEO, FinSpark India',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=120',
    rating: 5,
    review: 'Netrova Technologies delivered our fintech dashboard beyond expectations. The AI integration was seamless, and the UI is stunning. Our clients love the new platform.',
  },
  {
    name: 'Priya Sharma',
    role: 'Product Manager, MedConnect',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=120',
    rating: 5,
    review: 'The healthcare platform they built for us handles thousands of appointments daily without a glitch. Their attention to detail in UX design truly sets them apart.',
  },
  {
    name: 'Arjun Kapoor',
    role: 'Founder, RetailEdge',
    image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=120',
    rating: 5,
    review: 'Our e-commerce revenue grew 3x after Netrova rebuilt our platform. The performance optimization and mobile experience are world-class. Highly recommended!',
  },
  {
    name: 'Sneha Reddy',
    role: 'CTO, CloudStack Solutions',
    image: 'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=120',
    rating: 5,
    review: 'Their DevOps expertise saved us countless hours. The CI/CD pipeline they set up is flawless. The team is proactive, communicative, and technically excellent.',
  },
  {
    name: 'Vikram Singh',
    role: 'Director, AutoSense Analytics',
    image: 'https://images.pexels.com/photos/1933873/pexels-photo-1933873.jpeg?auto=compress&cs=tinysrgb&w=120',
    rating: 5,
    review: 'We needed a real-time analytics dashboard urgently. Netrova delivered in 6 weeks with exactly what we needed and more. The data visualizations are impressive.',
  },
  {
    name: 'Meera Nair',
    role: 'Head of Digital, SpiceRoute Foods',
    image: 'https://images.pexels.com/photos/1181695/pexels-photo-1181695.jpeg?auto=compress&cs=tinysrgb&w=120',
    rating: 5,
    review: 'From initial design to final deployment, Netrova was professional and reliable. The restaurant platform they built increased our online orders by 180%.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="orb w-80 h-80 bg-sky-400 top-0 left-1/2 -translate-x-1/2 opacity-8" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mx-auto mb-6">
            <Star className="w-3 h-3" />
            Client Stories
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-5">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Real feedback from real clients who've experienced the Netrova difference.
          </p>
        </div>

        {/* Testimonial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="glass-card rounded-2xl p-7 flex flex-col">
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-sky-400/30 mb-4 flex-shrink-0" />

              {/* Review */}
              <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-1">
                "{t.review}"
              </p>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-white/10"
                />
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
