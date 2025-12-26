// src/App.tsx
import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Timeline from "./components/Timeline";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Projects from "./components/Projects";
import Government from "./components/Government";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { observeElements } from "./utils/animations";
import ChatBot from "./components/ChatBot"; // <-- import

function App() {
  useEffect(() => {
    const observer = observeElements();

    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target && target.hash) {
        e.preventDefault();
        const element = document.querySelector(target.hash);
        if (element) {
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - 80;
          window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
      }
    };

    const links = Array.from(document.querySelectorAll('a[href^="#"]'));
    links.forEach(link => link.addEventListener('click', handleSmoothScroll));

    return () => {
      observer.disconnect();
      links.forEach(link => link.removeEventListener('click', handleSmoothScroll));
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-white overflow-hidden">
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <section id="about" className="fade-in-section"><About /></section>
          <section id="skills" className="fade-in-section"><Skills /></section>
          <section id="timeline" className="fade-in-section"><Timeline /></section>
          <section id="experience" className="fade-in-section"><Experience /></section>
          <section id="education" className="fade-in-section"><Education /></section>
          <section id="achievements" className="fade-in-section"><Achievements /></section>
          <section id="projects" className="fade-in-section"><Projects /></section>
          <section id="government" className="fade-in-section"><Government /></section>
          <section id="contact" className="fade-in-section"><Contact /></section>
        </main>
        <Footer />
        <ScrollToTop />
      </div>

      {/* ChatBot - placed at root so always available */}
      <ChatBot />
    </div>
  );
}

export default App;
