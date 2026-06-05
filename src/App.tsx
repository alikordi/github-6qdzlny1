import { Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { BenefitsSection } from './components/BenefitsSection';
import { CoursesSection } from './components/CoursesSection';
import { QualificationsSection } from './components/QualificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Impressum } from './pages/Impressum';
import { AGB } from './pages/AGB';
import { Datenschutz } from './pages/Datenschutz';

function HomePage() {
  const scrollToContact = () => {
    const element = document.getElementById('kontakt');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#ADD8E6]">
      <Navigation />
      <HeroSection onOpenModal={scrollToContact} />
      <BenefitsSection onOpenModal={scrollToContact} />
      <CoursesSection onOpenModal={scrollToContact} />
      <QualificationsSection onOpenModal={scrollToContact} />
      <ContactSection onOpenModal={scrollToContact} />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/impressum" element={<Impressum />} />
      <Route path="/agb" element={<AGB />} />
      <Route path="/datenschutz" element={<Datenschutz />} />
    </Routes>
  );
}

export default App;
