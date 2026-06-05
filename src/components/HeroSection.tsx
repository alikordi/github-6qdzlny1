import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface HeroSectionProps {
  onOpenModal: () => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  const textRef = useScrollAnimation();
  const imageRef = useScrollAnimation();

  return (
    <section
      id="hero"
      className="relative min-h-[52vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-12 bg-[#ADD8E6] overflow-hidden"
    >
      <div
        className="absolute top-12 right-8 w-32 h-32 lg:w-48 lg:h-48 opacity-[0.28] pointer-events-none rotate-45 hidden lg:block z-0"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div
        className="absolute bottom-16 left-8 w-28 h-28 lg:w-40 lg:h-40 opacity-[0.28] pointer-events-none -rotate-12 hidden md:block z-0"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div
        className="absolute top-32 left-16 w-24 h-24 lg:w-36 lg:h-36 opacity-[0.25] pointer-events-none rotate-[25deg] hidden lg:block z-0"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div
        className="absolute bottom-32 right-20 w-28 h-28 lg:w-44 lg:h-44 opacity-[0.26] pointer-events-none -rotate-[35deg] hidden lg:block z-0"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div
        className="absolute top-1/2 left-1/4 w-20 h-20 lg:w-32 lg:h-32 opacity-[0.22] pointer-events-none rotate-[60deg] hidden md:block z-0"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div ref={textRef} className="order-2 lg:order-1 scroll-animate">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#1E3A5F] mb-2 leading-tight">
              Peter Pfaffenbauer
            </h1>

            <h2 className="text-2xl sm:text-3xl font-light text-[#1E3A5F] mb-4">
              Yogalehrer
            </h2>

            <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-[#1E3A5F] mb-8 max-w-[600px]">
              Yoga ist für jedes Alter geeignet. Es ist nie zu spät mit Yoga zu beginnen.
            </p>

            <button
              onClick={onOpenModal}
              className="bg-white text-[#1E3A5F] px-8 py-4 rounded-lg font-medium text-lg hover:bg-gray-100 hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 ease-out"
            >
              Termin vereinbaren
            </button>
          </div>

          <div ref={imageRef} className="order-1 lg:order-2 flex justify-center lg:justify-end scroll-animate scroll-animate-delay-200">
            <div className="relative w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px]">
              <div className="absolute inset-0 bg-[#808080]/10 rounded-full blur-3xl"></div>

              <div className="relative w-full h-full rounded-full bg-[#F5F5F5] flex items-center justify-center shadow-2xl border-4 border-white overflow-hidden">
                <img
                  src="/_mg_3977-compressed.jpg"
                  alt="Peter Pfaffenbauer - Yogalehrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#999999]/30 to-transparent"></div>
    </section>
  );
}
