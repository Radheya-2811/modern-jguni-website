import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Partners from './components/Partners';
import About from './components/About';
import Programs from './components/Programs';
import Features from './components/Features';
import Campus from './components/Campus';
import Faculty from './components/Faculty';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main>
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <Hero />
      <Partners />
      <About />
      <Programs />
      <Features />
      <Campus />
      <Faculty />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
