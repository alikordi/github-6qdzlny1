import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#ADD8E6] backdrop-blur-md shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <button
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-3 hover:opacity-90 transition-opacity duration-300"
            >
              <img
                src="/chatgpt_image_dec_14,_2025,_07_46_24_pm.png"
                alt="Yoga Mit Peter Logo"
                className="h-12 w-12"
                style={{ backgroundColor: '#ADD8E6' }}
              />
              <span className="text-xl font-semibold text-[#1E3A5F]">Yoga Mit Peter</span>
            </button>
          </div>

          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection('benefits')}
              className="text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300 font-medium"
            >
              Vorteile
            </button>
            <button
              onClick={() => scrollToSection('kurse')}
              className="text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300 font-medium"
            >
              Kurse
            </button>
            <button
              onClick={() => scrollToSection('qualifikationen')}
              className="text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300 font-medium"
            >
              Qualifikationen
            </button>
            <button
              onClick={() => scrollToSection('kontakt')}
              className="text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300 font-medium"
            >
              Termin
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn p-4">
            <div className="bg-[#ADD8E6] rounded-2xl shadow-2xl w-full max-w-md p-8 animate-fadeInUp mt-[36rem]">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <img
                    src="/chatgpt_image_dec_14,_2025,_07_46_24_pm.png"
                    alt="Yoga Mit Peter Logo"
                    className="h-10 w-10"
                  />
                  <span className="text-xl font-semibold text-[#1E3A5F]">Yoga Mit Peter</span>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300"
                  aria-label="Close menu"
                >
                  <X size={28} />
                </button>
              </div>
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection('benefits')}
                  className="text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300 font-medium text-left py-3 text-lg"
                >
                  Vorteile
                </button>
                <button
                  onClick={() => scrollToSection('kurse')}
                  className="text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300 font-medium text-left py-3 text-lg"
                >
                  Kurse
                </button>
                <button
                  onClick={() => scrollToSection('qualifikationen')}
                  className="text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300 font-medium text-left py-3 text-lg"
                >
                  Qualifikationen
                </button>
                <button
                  onClick={() => scrollToSection('kontakt')}
                  className="text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300 font-medium text-left py-3 text-lg"
                >
                  Termin
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
