import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function AGB() {
  const backButtonRef = useScrollAnimation();
  const titleRef = useScrollAnimation();
  const section1Ref = useScrollAnimation();
  const section2Ref = useScrollAnimation();
  const section3Ref = useScrollAnimation();
  const section4Ref = useScrollAnimation();
  const section5Ref = useScrollAnimation();
  const section6Ref = useScrollAnimation();
  const section7Ref = useScrollAnimation();
  const section8Ref = useScrollAnimation();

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

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 sm:p-12">
          <h1 ref={titleRef} className="text-4xl font-bold text-[#1E3A5F] mb-8 scroll-animate">Allgemeine Geschäftsbedingungen (AGB)</h1>

          <div className="prose prose-lg max-w-none text-[#1E3A5F] space-y-6">
            <section ref={section1Ref} className="scroll-animate scroll-animate-delay-100">
              <h2 className="text-2xl font-semibold mb-4">1. Geltungsbereich</h2>
              <p>
                Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge über Yoga-Kurse und -Dienstleistungen, die zwischen Peter Pfaffenbauer und den Kursteilnehmern geschlossen werden.
              </p>
            </section>

            <section ref={section2Ref} className="scroll-animate scroll-animate-delay-200">
              <h2 className="text-2xl font-semibold mb-4">2. Vertragsschluss</h2>
              <p>
                Der Vertrag kommt durch Anmeldung des Teilnehmers und Bestätigung durch den Kursleiter zustande. Die Anmeldung kann schriftlich, per E-Mail oder telefonisch erfolgen.
              </p>
            </section>

            <section ref={section3Ref} className="scroll-animate scroll-animate-delay-300">
              <h2 className="text-2xl font-semibold mb-4">3. Kursgebühren und Zahlung</h2>
              <p>
                Die Kursgebühren sind vor Kursbeginn oder zum vereinbarten Zeitpunkt zu entrichten. Die Zahlung kann bar, per Überweisung oder nach Absprache erfolgen. Bei Nichtzahlung kann der Teilnehmer vom Kurs ausgeschlossen werden.
              </p>
            </section>

            <section ref={section4Ref} className="scroll-animate scroll-animate-delay-400">
              <h2 className="text-2xl font-semibold mb-4">4. Rücktritt und Stornierung</h2>
              <p>
                Ein Rücktritt vom Vertrag ist bis zu 7 Tage vor Kursbeginn kostenlos möglich. Bei späterem Rücktritt oder Nichterscheinen wird die volle Kursgebühr fällig, sofern kein Ersatzteilnehmer gestellt werden kann.
              </p>
            </section>

            <section ref={section5Ref} className="scroll-animate scroll-animate-delay-100">
              <h2 className="text-2xl font-semibold mb-4">5. Absage durch den Kursleiter</h2>
              <p>
                Der Kursleiter behält sich vor, Kurse bei zu geringer Teilnehmerzahl oder aus wichtigem Grund abzusagen. In diesem Fall werden bereits gezahlte Gebühren vollständig erstattet.
              </p>
            </section>

            <section ref={section6Ref} className="scroll-animate scroll-animate-delay-200">
              <h2 className="text-2xl font-semibold mb-4">6. Haftung</h2>
              <p>
                Die Teilnahme an den Yoga-Kursen erfolgt auf eigene Gefahr. Der Kursleiter haftet nicht für Unfälle, Verletzungen oder Schäden, die während oder im Zusammenhang mit dem Kurs entstehen, es sei denn, diese beruhen auf Vorsatz oder grober Fahrlässigkeit.
              </p>
              <p>
                Teilnehmer mit gesundheitlichen Beschwerden sollten vor Kursbeginn einen Arzt konsultieren und den Kursleiter über bestehende Einschränkungen informieren.
              </p>
            </section>

            <section ref={section7Ref} className="scroll-animate scroll-animate-delay-300">
              <h2 className="text-2xl font-semibold mb-4">7. Verschwiegenheit</h2>
              <p>
                Alle persönlichen Informationen, die während des Kurses bekannt werden, werden vertraulich behandelt.
              </p>
            </section>

            <section ref={section8Ref} className="scroll-animate scroll-animate-delay-400">
              <h2 className="text-2xl font-semibold mb-4">8. Schlussbestimmungen</h2>
              <p>
                Änderungen oder Ergänzungen dieser AGB bedürfen der Schriftform. Es gilt deutsches Recht.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
