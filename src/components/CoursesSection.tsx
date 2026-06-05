import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface CoursesSectionProps {
  onOpenModal: () => void;
}

export function CoursesSection({ onOpenModal }: CoursesSectionProps) {
  const titleRef = useScrollAnimation();
  const course1Ref = useScrollAnimation();
  const course2Ref = useScrollAnimation();
  const buttonRef = useScrollAnimation();

  return (
    <section id="kurse" className="py-12 px-4 sm:px-6 lg:px-8 bg-[#ADD8E6] relative overflow-hidden">
      <div
        className="absolute top-10 left-5 w-32 h-32 pointer-events-none opacity-15"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
          transform: 'rotate(25deg)',
        }}
      />
      <div
        className="absolute top-32 right-10 w-24 h-24 pointer-events-none opacity-12"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
          transform: 'rotate(-45deg)',
        }}
      />
      <div
        className="absolute bottom-20 left-16 w-28 h-28 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
          transform: 'rotate(120deg)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 ref={titleRef} className="text-4xl sm:text-5xl font-bold text-[#1E3A5F] text-center mb-10 scroll-animate">
          Meine Kurse
        </h2>

        <div className="space-y-12">
          <div ref={course1Ref} className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center scroll-animate scroll-animate-delay-100 relative">
            <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-6 relative z-10">
              <h3 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] mb-6">
                Gruppenkurse
              </h3>
              <div className="space-y-1 text-lg sm:text-xl text-[#1E3A5F]" style={{ lineHeight: '1.9' }}>
                <p>
                  <span className="font-semibold">Ort:</span> Bürger- und Kulturzentrum Aldersbach
                </p>
                <p>
                  <span className="font-semibold">Tag:</span> Dienstag
                </p>
                <p className="font-semibold mt-4">Kurse:</p>
                <p className="pl-4">18:30 – 19:30 – Hatha Yoga für Männer</p>
                <p className="pl-4">20:00 – 21:00 – Hatha Yoga für Männer</p>
              </div>
            </div>

            <div className="flex justify-center items-center lg:justify-start relative">
              <div className="relative w-full max-w-[550px] aspect-square">
                <div className="absolute inset-0 bg-[#F5F5F5] rounded-xl shadow-lg flex items-center justify-center overflow-hidden">
                  <img
                    src="/whatsapp_image_2025-12-04_at_5.58.48_pm_(5) copy.jpeg"
                    alt="Peter Pfaffenbauer - Yoga Instructor"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="absolute -top-8 -right-8 w-20 h-20 pointer-events-none"
                  style={{
                    backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    filter: 'hue-rotate(90deg) saturate(2)',
                    opacity: '0.2',
                    transform: 'rotate(-65deg)',
                  }}
                />
                <div
                  className="absolute -bottom-6 -left-6 w-24 h-24 pointer-events-none"
                  style={{
                    backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    filter: 'hue-rotate(90deg) saturate(2)',
                    opacity: '0.18',
                    transform: 'rotate(95deg)',
                  }}
                />
              </div>
            </div>
          </div>

          <div ref={course2Ref} className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center scroll-animate scroll-animate-delay-200 relative">
            <div
              className="absolute -top-10 left-1/4 w-20 h-20 pointer-events-none hidden lg:block"
              style={{
                backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                filter: 'hue-rotate(90deg) saturate(2)',
                opacity: '0.15',
                transform: 'rotate(150deg)',
              }}
            />
            <div
              className="absolute bottom-5 right-1/4 w-24 h-24 pointer-events-none hidden lg:block"
              style={{
                backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                filter: 'hue-rotate(90deg) saturate(2)',
                opacity: '0.12',
                transform: 'rotate(-25deg)',
              }}
            />

            <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-6 relative z-10">
              <h3 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] mb-6">
                Privatstunde
              </h3>
              <div className="space-y-1 text-lg sm:text-xl text-[#1E3A5F]" style={{ lineHeight: '1.9' }}>
                <p>
                  <span className="font-semibold">Ort:</span> Tinyhouse, Aldersbach
                </p>
                <p>
                  <span className="font-semibold">Dauer:</span> 1 Stunde
                </p>
                <p>
                  <span className="font-semibold">Preis:</span> €35
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 px-6 relative z-10">
              <div className="grid grid-cols-2 gap-4 w-full max-w-[540px]">
                <div className="rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-[1.02] w-full max-w-[260px] aspect-[3/4]">
                  <img
                    src="/whatsapp_image_2025-12-14_at_7.44.34_pm_(1).jpeg"
                    alt="Tinyhouse Yoga Studio Interior 2"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-[1.02] w-full max-w-[260px] aspect-[3/4]">
                  <img
                    src="/whatsapp_image_2025-12-14_at_7.44.34_pm.jpeg"
                    alt="Tinyhouse Yoga Studio Interior 3"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div ref={buttonRef} className="flex justify-center mt-10 scroll-animate scroll-animate-delay-300">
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
