import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function Datenschutz() {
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
  const section9Ref = useScrollAnimation();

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
          <h1 ref={titleRef} className="text-4xl font-bold text-[#1E3A5F] mb-8 scroll-animate">Datenschutzerklärung</h1>

          <div className="prose prose-lg max-w-none text-[#1E3A5F] space-y-6">
            <section ref={section1Ref} className="scroll-animate scroll-animate-delay-100">
              <h2 className="text-2xl font-semibold mb-4">1. Datenschutz auf einen Blick</h2>
              <h3 className="text-xl font-semibold mb-3">Allgemeine Hinweise</h3>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              </p>
            </section>

            <section ref={section2Ref} className="scroll-animate scroll-animate-delay-200">
              <h3 className="text-xl font-semibold mb-3">Datenerfassung auf dieser Website</h3>
              <h4 className="text-lg font-semibold mb-2">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h4>
              <p>
                Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
              </p>
              <h4 className="text-lg font-semibold mb-2">Wie erfassen wir Ihre Daten?</h4>
              <p>
                Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben oder per E-Mail an uns senden.
              </p>
              <p>
                Andere Daten werden automatisch beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).
              </p>
            </section>

            <section ref={section3Ref} className="scroll-animate scroll-animate-delay-300">
              <h2 className="text-2xl font-semibold mb-4">2. Hosting</h2>
              <p>
                Wir hosten die Inhalte unserer Website bei unserem Dienstleister. Alle Daten, die im Rahmen der Nutzung dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert.
              </p>
            </section>

            <section ref={section4Ref} className="scroll-animate scroll-animate-delay-400">
              <h2 className="text-2xl font-semibold mb-4">3. Allgemeine Hinweise und Pflichtinformationen</h2>
              <h3 className="text-xl font-semibold mb-3">Datenschutz</h3>
              <p>
                Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
              </p>
              <p>
                Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen.
              </p>
            </section>

            <section ref={section5Ref} className="scroll-animate scroll-animate-delay-100">
              <h3 className="text-xl font-semibold mb-3">Hinweis zur verantwortlichen Stelle</h3>
              <p>
                Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
              </p>
              <p>
                Peter Pfaffenbauer<br />
                Schulstr. 9<br />
                94501 Aldersbach<br />
                Telefon: 0160/95921859<br />
                E-Mail: peterpfaffenbauer@web.de
              </p>
              <p>
                Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten entscheidet.
              </p>
            </section>

            <section ref={section6Ref} className="scroll-animate scroll-animate-delay-200">
              <h3 className="text-xl font-semibold mb-3">Speicherdauer</h3>
              <p>
                Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt.
              </p>
            </section>

            <section ref={section7Ref} className="scroll-animate scroll-animate-delay-300">
              <h3 className="text-xl font-semibold mb-3">Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
              <p>
                Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
              </p>
            </section>

            <section ref={section8Ref} className="scroll-animate scroll-animate-delay-400">
              <h3 className="text-xl font-semibold mb-3">Auskunft, Löschung und Berichtigung</h3>
              <p>
                Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung oder Löschung dieser Daten.
              </p>
            </section>

            <section ref={section9Ref} className="scroll-animate scroll-animate-delay-100">
              <h2 className="text-2xl font-semibold mb-4">4. Datenerfassung auf dieser Website</h2>
              <h3 className="text-xl font-semibold mb-3">Kontaktformular und E-Mail-Kontakt</h3>
              <p>
                Wenn Sie uns per Kontaktformular oder E-Mail Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular bzw. Ihrer E-Mail inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
              </p>
              <p>
                Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
