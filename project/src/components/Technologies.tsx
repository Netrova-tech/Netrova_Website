import { useState } from 'react';
import { Code2, Zap, ChevronLeft } from 'lucide-react';

const techData = {
  Frontend: {
    color: 'from-sky-400 to-cyan-400',
    borderColor: 'border-sky-400/40',
    shadowColor: 'shadow-sky-500/20',
    bgAccent: 'bg-sky-500/10',
    icon: '⚛',
    description: 'Modern frontend frameworks and libraries',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80',
    techs: [
      { name: 'React',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Next.js',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { name: 'TypeScript',    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'Tailwind CSS',  logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'Vue.js',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
      { name: 'Framer Motion', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg' },
      { name: 'Vite',          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg' },
      { name: 'Redux',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg' },
    ],
  },
  Backend: {
    color: 'from-emerald-400 to-teal-400',
    borderColor: 'border-emerald-400/40',
    shadowColor: 'shadow-emerald-500/20',
    bgAccent: 'bg-emerald-500/10',
    icon: '🔧',
    description: 'Powerful backend technologies and frameworks',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80',
    techs: [
      { name: 'Node.js',    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'Express.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      { name: 'Python',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Django',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg' },
      { name: 'FastAPI',    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
      { name: 'PHP',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
      { name: 'Java',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'REST APIs',  logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
    ],
  },
  Database: {
    color: 'from-amber-400 to-orange-400',
    borderColor: 'border-amber-400/40',
    shadowColor: 'shadow-amber-500/20',
    bgAccent: 'bg-amber-500/10',
    icon: '🗄',
    description: 'Robust database solutions and management',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&q=80',
    techs: [
      { name: 'PostgreSQL',    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'MongoDB',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'MySQL',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'Redis',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
      { name: 'Supabase',      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
      { name: 'Firebase',      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
      { name: 'Elasticsearch', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/elasticsearch/elasticsearch-original.svg' },
      { name: 'DynamoDB',      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dynamodb/dynamodb-original.svg' },
    ],
  },
  Cloud: {
    color: 'from-indigo-400 to-purple-400',
    borderColor: 'border-indigo-400/40',
    shadowColor: 'shadow-indigo-500/20',
    bgAccent: 'bg-indigo-500/10',
    icon: '☁',
    description: 'Cloud infrastructure and deployment',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80',
    techs: [
      { name: 'AWS',            logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
      { name: 'Google Cloud',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg' },
      { name: 'Azure',          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
      { name: 'Docker',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Kubernetes',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
      { name: 'Vercel',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg' },
      { name: 'GitHub Actions', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { name: 'Jenkins',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg' },
    ],
  },
};

type CategoryKey = keyof typeof techData;

export default function Technologies() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey | null>(null);
  const categories = Object.keys(techData) as CategoryKey[];

  const handleCardClick = (cat: CategoryKey) => {
    setActiveCategory(prev => (prev === cat ? null : cat));
  };

  return (
    <section id="technologies" className="section-padding relative overflow-hidden">
      <div className="orb w-96 h-96 bg-indigo-600 top-0 -left-32 opacity-8" />
      <div className="orb w-80 h-80 bg-teal-500 bottom-0 right-0 opacity-8" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mx-auto mb-6">
            <Code2 className="w-3 h-3" />
            Tech Stack
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-5">
            Technologies We <span className="gradient-text">Master</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We leverage industry-leading tools and frameworks to build high-performance, scalable solutions.
          </p>
        </div>

        {/* === DEFAULT: 4 category cards === */}
        {!activeCategory && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {categories.map(cat => {
              const data = techData[cat];
              return (
                <button
                  key={cat}
                  onClick={() => handleCardClick(cat)}
                  className={`group relative overflow-hidden rounded-2xl border ${data.borderColor} cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl ${data.shadowColor} text-left`}
                >
                  {/* Cover image */}
                  <div className="relative h-40 w-full overflow-hidden">
                    <img
                      src={data.image}
                      alt={cat}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-[#050810]/50 to-transparent" />
                    {/* Category icon badge */}
                    <div className={`absolute top-3 right-3 w-10 h-10 rounded-xl bg-gradient-to-br ${data.color} flex items-center justify-center text-xl shadow-lg`}>
                      {data.icon}
                    </div>
                  </div>

                  {/* Card body */}
                  <div className={`p-5 ${data.bgAccent}`}>
                    <h3 className="text-white text-lg font-bold mb-1">{cat}</h3>
                    <p className="text-slate-400 text-xs mb-3 leading-relaxed">{data.description}</p>

                    {/* Mini logo strip */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {data.techs.slice(0, 5).map(tech => (
                        <img
                          key={tech.name}
                          src={tech.logo}
                          alt={tech.name}
                          title={tech.name}
                          className="w-5 h-5 object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                        />
                      ))}
                      <span className="text-slate-500 text-xs">+{data.techs.length - 5} more</span>
                    </div>

                    <div className={`mt-3 text-xs font-semibold bg-gradient-to-r ${data.color} bg-clip-text text-transparent`}>
                      Explore {data.techs.length} technologies →
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* === EXPANDED: selected category === */}
        {activeCategory && (() => {
          const current = techData[activeCategory];
          return (
            <div className="glass-card rounded-3xl overflow-hidden mb-12">
              {/* Hero banner */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={current.image}
                  alt={activeCategory}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#050810]/90 via-[#050810]/60 to-transparent" />
                <div className="absolute inset-0 flex items-center px-8 lg:px-12 gap-5">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${current.color} flex items-center justify-center text-3xl shadow-xl`}>
                    {current.icon}
                  </div>
                  <div>
                    <h3 className="text-white text-3xl font-bold">{activeCategory}</h3>
                    <p className="text-slate-300 text-sm mt-1">{current.description}</p>
                  </div>
                </div>
              </div>

              <div className="p-8 lg:p-12">
                {/* Back button */}
                <button
                  onClick={() => setActiveCategory(null)}
                  className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-sm font-medium mb-8"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back to all categories
                </button>

                {/* Tech cards — horizontal wrap */}
                <div className="flex flex-wrap gap-4">
                  {current.techs.map((tech) => (
                    <div
                      key={tech.name}
                      className={`group flex flex-col items-center gap-3 rounded-2xl px-6 py-5 min-w-[110px] border ${current.borderColor} bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-lg ${current.shadowColor}`}
                    >
                      <img
                        src={tech.logo}
                        alt={tech.name}
                        className="w-10 h-10 object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <span className="text-white text-xs font-semibold text-center leading-tight">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {/* Bottom CTA */}
        <div className="text-center mt-4">
          <p className="text-slate-400 text-base mb-6">
            Need a technology not listed? We're always expanding our expertise. Let's discuss your project!
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-white font-semibold rounded-xl"
          >
            <Zap className="w-5 h-5" />
            Discuss Your Tech Stack
          </button>
        </div>
      </div>
    </section>
  );
}