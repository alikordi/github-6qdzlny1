import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function Impressum() {
  const backButtonRef = useScrollAnimation();
  const titleRef = useScrollAnimation();
  const section1Ref = useScrollAnimation();
  const section2Ref = useScrollAnimation();
  const section3Ref = useScrollAnimation();
  const section4Ref = useScrollAnimation();

  return (
    <div className="min-h-screen bg-[#ADD8E6] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div
        className="absolute top-20 left-[10%] w-32 h-32 opacity-[0.27] pointer-events-none rotate-12"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div
        className="absolute bottom-32 right-[15%] w-28 h-28 opacity-[0.27] pointer-events-none -rotate-45"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div className="max-w-4xl mx-auto">
        <div ref={backButtonRef} className="scroll-animate">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300 mb-8 group"
          >
            <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="text-lg font-medium">Zurück zur Startseite</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12">
          <h1 ref={titleRef} className="text-4xl font-bold text-[#1E3A5F] mb-8 scroll-animate">
            Impressum
          </h1>

          <div className="prose prose-lg max-w-none text-[#1E3A5F] space-y-6">
            <section ref={section1Ref} className="scroll-animate scroll-animate-delay-100">
              <h2 className="text-2xl font-semibold mb-4">Angaben gemäß § 5 DDG</h2>
              <p>
                Peter Pfaffenbauer<br />
                Schulstr. 9<br />
                94501 Aldersbach<br />
                Steuernummer: 153/258/00922
              </p>
            </section>

            <section ref={section2Ref} className="scroll-animate scroll-animate-delay-200">
              <h2 className="text-2xl font-semibold mb-4">Kontakt</h2>
              <p>
                Telefon: 0160/95921859<br />
                E-Mail: peterpfaffenbauer@web.de
              </p>
            </section>

            <section ref={section3Ref} className="scroll-animate scroll-animate-delay-300">
              <h2 className="text-2xl font-semibold mb-4">EU-Streitschlichtung</h2>
              <p>
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
                <a
                  href="https://ec.europa.eu/consumers/odr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1E3A5F] hover:text-[#2a4f7f] underline"
                >
                  {' '}https://ec.europa.eu/consumers/odr/
                </a>
                .
                <br />
                Unsere E-Mail-Adresse finden Sie oben im Impressum.
              </p>
            </section>

            <section ref={section4Ref} className="scroll-animate scroll-animate-delay-400">
              <h2 className="text-2xl font-semibold mb-4">
                Verbraucherstreitbeilegung/Universalschlichtungsstelle
              </h2>
              <p>
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}