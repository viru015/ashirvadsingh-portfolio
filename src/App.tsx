import Background from './components/Background';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Milestones from './components/Milestones';
import Hackathons from './components/Hackathons';
import Certificates from './components/Certificates';
import Learning from './components/Learning';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Background />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Milestones />
        <Hackathons />
        <Certificates />
        <Learning />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
