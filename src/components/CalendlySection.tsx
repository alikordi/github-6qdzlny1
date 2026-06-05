import { useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function CalendlySection() {
  const titleRef = useScrollAnimation();
  const widgetRef = useScrollAnimation();

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      const existingScript = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <section id="termin" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#ADD8E6] relative overflow-hidden">
      <div
        className="absolute top-20 left-12 w-24 h-24 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
          transform: 'rotate(45deg)',
        }}
      />
      <div
        className="absolute bottom-24 right-16 w-20 h-20 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
          transform: 'rotate(-75deg)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div ref={titleRef} className="text-center mb-12 scroll-animate">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1E3A5F] mb-4">
            Termin vereinbaren
          </h2>
          <p className="text-lg sm:text-xl text-[#1E3A5F] max-w-2xl mx-auto">
            Wählen Sie einen passenden Termin für Ihre Yoga-Stunde
          </p>
        </div>

        <div ref={widgetRef} className="max-w-[1000px] mx-auto bg-white rounded-xl shadow-lg overflow-hidden scroll-animate scroll-animate-delay-200">
          <div
            className="calendly-inline-widget"
            data-url="https://calendly.com/peterpfaffenbauer/yoga-stunde?hide_event_type_details=1&background_color=ffffff&text_color=000000&primary_color=1a1a1a"
            style={{ minWidth: '320px', height: '700px' }}
          />
        </div>
      </div>
    </section>
  );
}
