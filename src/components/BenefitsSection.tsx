import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface BenefitsSectionProps {
  onOpenModal: () => void;
}

export function BenefitsSection({ onOpenModal }: BenefitsSectionProps) {
  const titleRef = useScrollAnimation();
  const benefit1Ref = useScrollAnimation();
  const benefit2Ref = useScrollAnimation();
  const benefit3Ref = useScrollAnimation();
  const buttonRef = useScrollAnimation();

  return (
    <section id="benefits" className="relative py-12 px-4 sm:px-6 lg:px-8 bg-[#ADD8E6] overflow-hidden">
      <div
        className="absolute top-20 left-10 w-24 h-24 lg:w-36 lg:h-36 opacity-[0.24] pointer-events-none rotate-[15deg] hidden lg:block"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div
        className="absolute top-1/3 right-12 w-28 h-28 lg:w-40 lg:h-40 opacity-[0.25] pointer-events-none -rotate-[20deg] hidden lg:block"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div
        className="absolute bottom-32 left-16 w-32 h-32 opacity-[0.23] pointer-events-none rotate-[40deg] hidden md:block"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div
        className="absolute bottom-24 right-20 w-28 h-28 opacity-[0.26] pointer-events-none -rotate-[30deg] hidden md:block"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div
        className="absolute top-1/2 left-1/3 w-20 h-20 opacity-[0.20] pointer-events-none rotate-[55deg] hidden lg:block"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 ref={titleRef} className="text-4xl sm:text-5xl font-bold text-[#1E3A5F] text-center mb-10 scroll-animate">
          Warum Yoga?
        </h2>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div ref={benefit1Ref} className="flex flex-col items-center scroll-animate scroll-animate-delay-100">
              <div className="text-center max-w-md">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#1E3A5F] mb-4">
                  Beweglichkeitsboost für alle Altersgruppen
                </h3>
                <p className="text-base sm:text-lg leading-relaxed text-[#1E3A5F] mb-6">
                  Besonders im fortgeschrittenen Alter hilft Yoga dabei, die Beweglichkeit zu
                  erhalten, die Balance zu verbessern und das allgemeine Wohlbefinden zu steigern.
                </p>
              </div>

              <div
                className="w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] opacity-[0.27] pointer-events-none"
                style={{
                  backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                  filter: 'hue-rotate(90deg) saturate(2)',
                  transform: 'rotate(-12deg)',
                }}
              />
            </div>

            <div ref={benefit2Ref} className="flex flex-col items-center scroll-animate scroll-animate-delay-200">
              <div className="text-center max-w-md">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#1E3A5F] mb-4">
                  Linderung von Schmerzen und Müdigkeit
                </h3>
                <p className="text-base sm:text-lg leading-relaxed text-[#1E3A5F] mb-6">
                  Sanfte altersgerechte Yogaübungen unterstützen das Herz-Kreislaufsystem und
                  können Gelenkschmerzen lindern.
                </p>
              </div>

              <div
                className="w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] opacity-[0.27] pointer-events-none"
                style={{
                  backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                  filter: 'hue-rotate(90deg) saturate(2)',
                  transform: 'rotate(8deg)',
                }}
              />
            </div>
          </div>

          <div ref={benefit3Ref} className="flex flex-col items-center scroll-animate scroll-animate-delay-300 lg:col-span-2">
            <div className="text-center max-w-md">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1E3A5F] mb-4">
                Yoga für die Gesundheit des gesamten Körpers
              </h3>
              <p className="text-base sm:text-lg leading-relaxed text-[#1E3A5F] mb-6">
                Ganz gleich, wie alt du bist, Yoga hilft, den Körper zu stärken, den Geist zu
                beruhigen und das Leben zu genießen.
              </p>
            </div>

            <div
              className="w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] opacity-[0.27] pointer-events-none"
              style={{
                backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                filter: 'hue-rotate(90deg) saturate(2)',
                transform: 'rotate(0deg)',
              }}
            />
          </div>
        </div>

        <div ref={buttonRef} className="flex justify-center mt-8 scroll-animate scroll-animate-delay-400">
          <button
            onClick={onOpenModal}
            className="bg-white text-[#1E3A5F] px-8 py-4 rounded-lg font-medium text-lg hover:bg-gray-100 hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 ease-out"
          >
            Termin vereinbaren
          </button>
        </div>
      </div>
    </section>
  );
}
