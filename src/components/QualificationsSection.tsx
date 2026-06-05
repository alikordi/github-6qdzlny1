import { Check } from 'lucide-react';
import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { CertificateModal } from './CertificateModal';

interface QualificationsSectionProps {
  onOpenModal: () => void;
}

export function QualificationsSection({ onOpenModal }: QualificationsSectionProps) {
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const titleRef = useScrollAnimation();
  const qual1Ref = useScrollAnimation();
  const qual2Ref = useScrollAnimation();
  const qual3Ref = useScrollAnimation();
  const buttonRef = useScrollAnimation();

  return (
    <>
      <CertificateModal isOpen={isCertificateOpen} onClose={() => setIsCertificateOpen(false)} />
      <section id="qualifikationen" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#ADD8E6] relative overflow-hidden text-[#1E3A5F]">
      <div
        className="absolute top-16 left-8 w-28 h-28 pointer-events-none"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
          opacity: '0.08',
          transform: 'rotate(35deg)',
        }}
      />
      <div
        className="absolute top-48 right-12 w-24 h-24 pointer-events-none"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
          opacity: '0.08',
          transform: 'rotate(-55deg)',
        }}
      />
      <div
        className="absolute bottom-32 left-10 w-32 h-32 pointer-events-none"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
          opacity: '0.08',
          transform: 'rotate(105deg)',
        }}
      />
      <div
        className="absolute bottom-64 right-16 w-20 h-20 pointer-events-none"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
          opacity: '0.08',
          transform: 'rotate(-15deg)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 ref={titleRef} className="text-4xl sm:text-5xl font-bold text-[#1E3A5F] text-center mb-20 scroll-animate">
          Ausbildung & Qualifikationen
        </h2>

        <div className="max-w-[900px] mx-auto relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-[3px] bg-[#999999] opacity-40 hidden lg:block" />

          <div className="space-y-24">
            <div ref={qual1Ref} className="relative grid lg:grid-cols-2 gap-8 items-center scroll-animate scroll-animate-delay-100">
              <div
                className="absolute -left-16 top-1/2 w-16 h-16 pointer-events-none hidden lg:block"
                style={{
                  backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  filter: 'hue-rotate(90deg) saturate(2)',
                  opacity: '0.08',
                  transform: 'rotate(75deg)',
                }}
              />
              <div className="lg:text-right relative z-10">
                <div className="bg-white rounded-xl shadow-lg p-10 inline-block w-full lg:max-w-[500px] border border-[#E5E5E5]">
                  <p className="text-lg sm:text-xl font-bold text-[#1E3A5F] mb-3">
                    September – Dezember 2024
                  </p>
                  <p className="text-base sm:text-lg text-[#1E3A5F] leading-relaxed mb-3">
                    Yogalehrerausbildung bei Marcel Clementi in Linz
                  </p>
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-sm font-medium text-[#1E3A5F]">Abgeschlossen</span>
                    <Check size={18} className="text-[#1E3A5F]" />
                  </div>
                </div>
              </div>

              <div className="hidden lg:flex justify-center items-center">
                <div className="w-64 h-64 rounded-full overflow-hidden shadow-lg">
                  <img
                    src="/whatsapp_image_2025-12-14_at_7.44.34_pm_(2).jpeg"
                    alt="Yoga Teacher Training Certificate"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:hidden flex justify-center mb-4">
                <div className="w-64 h-64 rounded-full overflow-hidden shadow-lg">
                  <img
                    src="/whatsapp_image_2025-12-14_at_7.44.34_pm_(2).jpeg"
                    alt="Yoga Teacher Training Certificate"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:hidden" />
            </div>

            <div ref={qual2Ref} className="relative grid lg:grid-cols-2 gap-8 items-center scroll-animate scroll-animate-delay-200">
              <div
                className="absolute -right-16 top-1/2 w-18 h-18 pointer-events-none hidden lg:block"
                style={{
                  backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  filter: 'hue-rotate(90deg) saturate(2)',
                  opacity: '0.08',
                  transform: 'rotate(-85deg)',
                }}
              />
              <div className="hidden lg:flex justify-center items-center">
                <div className="bg-white rounded-full p-4.5">
                  <Check size={48} className="text-[#1E3A5F]" />
                </div>
              </div>

              <div className="lg:hidden flex justify-center mb-4">
                <div className="bg-white rounded-full p-4.5">
                  <Check size={48} className="text-[#1E3A5F]" />
                </div>
              </div>

              <div className="lg:text-left relative z-10">
                <div className="bg-white rounded-xl shadow-lg p-10 inline-block w-full lg:max-w-[500px] border border-[#E5E5E5]">
                  <p className="text-lg sm:text-xl font-bold text-[#1E3A5F] mb-3">
                    Dezember/Januar 2025/26
                  </p>
                  <p className="text-base sm:text-lg text-[#1E3A5F] leading-relaxed mb-3">
                    YinYoga Ausbildung beim Fortbildungszentrum Landshut bei Elke Lehner-Nouokousky
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-[#1E3A5F]">Abgeschlossen</span>
                    <Check size={18} className="text-[#1E3A5F]" />
                  </div>
                </div>
              </div>
            </div>

            <div ref={qual3Ref} className="relative grid lg:grid-cols-2 gap-8 items-center scroll-animate scroll-animate-delay-300">
              <div
                className="absolute -left-14 top-1/4 w-16 h-16 pointer-events-none hidden lg:block"
                style={{
                  backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  filter: 'hue-rotate(90deg) saturate(2)',
                  opacity: '0.08',
                  transform: 'rotate(140deg)',
                }}
              />
              <div className="lg:text-right relative z-10">
                <div className="bg-white rounded-xl shadow-lg p-10 inline-block w-full lg:max-w-[500px] border border-[#E5E5E5]">
                  <p className="text-lg sm:text-xl font-bold text-[#1E3A5F] mb-3">
                    Februar 2026
                  </p>
                  <p className="text-base sm:text-lg text-[#1E3A5F] leading-relaxed mb-3">
                    Silver Yoga Yoga 60+ bei Patrick Broome-Yoga in München
                  </p>
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-sm font-medium text-[#1E3A5F]">Abgeschlossen</span>
                    <Check size={18} className="text-[#1E3A5F]" />
                  </div>
                  <p className="text-xs text-[#1E3A5F] mt-3 text-right italic">
                    Teilnahmebestätigung vorhanden.
                  </p>
                </div>
              </div>

              <div className="hidden lg:flex flex-col justify-center items-center gap-3">
                <div className="w-64 h-64 rounded-full overflow-hidden shadow-lg">
                  <img
                    src="/silver-yoga-60-certificate.png.png"
                    alt="Silver Yoga 60+ Certificate"
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  onClick={() => setIsCertificateOpen(true)}
                  className="bg-[#ADD8E6] text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-[#9BC8D9] transition-colors duration-300"
                >
                  Zertifikat ansehen
                </button>
              </div>

              <div className="lg:hidden flex flex-col justify-center items-center mb-4 gap-3">
                <div className="w-64 h-64 rounded-full overflow-hidden shadow-lg">
                  <img
                    src="/silver-yoga-60-certificate.png.png"
                    alt="Silver Yoga 60+ Certificate"
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  onClick={() => setIsCertificateOpen(true)}
                  className="bg-[#ADD8E6] text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-[#9BC8D9] transition-colors duration-300"
                >
                  Zertifikat ansehen
                </button>
              </div>

              <div className="lg:hidden" />
            </div>
          </div>
        </div>

        <div ref={buttonRef} className="flex justify-center mt-16 scroll-animate scroll-animate-delay-400">
          <button
            onClick={onOpenModal}
            className="bg-white text-[#1E3A5F] px-8 py-4 rounded-lg font-medium text-lg hover:bg-gray-100 hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 ease-out"
          >
            Termin vereinbaren
          </button>
        </div>
      </div>
      </section>
    </>
  );
}
