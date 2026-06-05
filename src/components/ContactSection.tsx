import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Mail, Phone } from 'lucide-react';

interface ContactSectionProps {
  onOpenModal: () => void;
}

export function ContactSection({ onOpenModal }: ContactSectionProps) {
  const titleRef = useScrollAnimation();
  const contactInfoRef = useScrollAnimation();
  const imageRef = useScrollAnimation();

  return (
    <section id="kontakt" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#ADD8E6]">
      <div className="max-w-7xl mx-auto">
        <h2 ref={titleRef} className="text-4xl sm:text-5xl font-bold text-[#1E3A5F] text-center mb-20 scroll-animate">
          Termin Vereinbaren
        </h2>

        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div ref={contactInfoRef} className="relative scroll-animate scroll-animate-delay-100">
            <div
              className="absolute inset-0 -inset-4 lg:-inset-8"
              style={{
                backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                filter: 'hue-rotate(90deg) saturate(2)',
                opacity: '0.27',
                transform: 'rotate(-7deg)',
                zIndex: 0,
              }}
            />

            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 sm:p-10 lg:p-12">
              <h3 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] mb-8">
                INTERESSIERT?
              </h3>

              <p className="text-[#1E3A5F] text-lg leading-relaxed mb-8">
                Dann melde dich ganz einfach per Email zum Kurs an. Falls noch Fragen dazu offen sind, ruf mich gerne an!
              </p>

              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <a
                  href="mailto:peterpfaffenbauer@web.de"
                  className="flex items-center justify-center gap-2 bg-white text-[#1E3A5F] px-6 py-3 rounded-lg hover:bg-[#1E3A5F] hover:text-white transition-all duration-200 shadow-md hover:shadow-lg min-h-[44px]"
                  aria-label="Per Email anmelden an peterpfaffenbauer@web.de"
                >
                  <Mail size={20} />
                  <span className="font-medium">Jetzt per Email anmelden</span>
                </a>

                <a
                  href="tel:+4916095921859"
                  className="flex items-center justify-center gap-2 bg-white text-[#1E3A5F] px-6 py-3 rounded-lg hover:bg-[#1E3A5F] hover:text-white transition-all duration-200 shadow-md hover:shadow-lg min-h-[44px]"
                  aria-label="Anrufen 0160 95921859"
                >
                  <Phone size={20} />
                  <span className="font-medium">Anrufen</span>
                </a>
              </div>
            </div>
          </div>

          <div ref={imageRef} className="flex justify-center items-center scroll-animate scroll-animate-delay-200">
            <div className="relative">
              <div
                className="absolute -inset-6 sm:-inset-8"
                style={{
                  backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                  filter: 'hue-rotate(90deg) saturate(2)',
                  opacity: '0.27',
                  transform: 'rotate(7deg)',
                  zIndex: 0,
                }}
              />

              <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] lg:w-[400px] lg:h-[400px] bg-[#F5F5F5] rounded-xl shadow-lg flex items-center justify-center overflow-hidden">
                <img
                  src="/_mg_3902-compressed.jpg"
                  alt="Peter Pfaffenbauer - Yoga Pose"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
