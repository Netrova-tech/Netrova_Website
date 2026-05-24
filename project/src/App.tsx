import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Technologies from './components/Technologies';
import Careers from './components/Careers';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Feedback from './components/Feedback';
import Footer from './components/Footer';
import ScrollReveal from './components/Scrollreveal';

function App() {
  return (
    <div className="min-h-screen bg-[#050810] text-slate-100 overflow-x-hidden">
      <Navbar />

      <Hero />
      <div className="divider" />

      <About />
      <div className="divider" />

      <ScrollReveal direction="left" distance={120} duration={900} delay={100}>
        <Services />
      </ScrollReveal>
      <div className="divider" />

      <ScrollReveal direction="scale" duration={1000} delay={50}>
        <Technologies />
      </ScrollReveal>
      <div className="divider" />

      <ScrollReveal direction="right" distance={120} duration={900} delay={100}>
        <Careers />
      </ScrollReveal>
      <div className="divider" />

      <ScrollReveal direction="up" distance={80} duration={850}>
        <FAQ />
      </ScrollReveal>
      <div className="divider" />

      <ScrollReveal direction="left" distance={100} duration={900} delay={80}>
        <Contact />
      </ScrollReveal>
      <div className="divider" />

      <ScrollReveal direction="up" distance={80} duration={850} delay={100}>
        <Feedback />
      </ScrollReveal>

      <ScrollReveal direction="up" distance={60} duration={700} threshold={0.04}>
        <Footer />
      </ScrollReveal>
    </div>
  );
}

export default App;