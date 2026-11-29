import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import SideIndex from './components/SideIndex';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import GallerySection from './sections/GallerySection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';

export default function App() {
  return (
    <div className="bg-ink font-sans text-white" style={{ overflowX: 'clip' }}>
      <Cursor />
      <Navbar />
      <SideIndex />
      <main>
        <HeroSection />
        <MarqueeSection />
        <GallerySection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <SkillsSection />
      </main>
      <ContactSection />
      <Footer />
    </div>
  );
}
