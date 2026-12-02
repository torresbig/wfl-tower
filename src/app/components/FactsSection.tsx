import { useEffect, useRef, useState } from "react";
import { Instagram } from "lucide-react";

/**
 * Die sieben Wissenswertes-Kacheln.
 * Die Inhalte bleiben bewusst zentral in diesem Array, damit später weitere
 * Kacheln ergänzt werden können, ohne die Scroll-Logik umbauen zu müssen.
 */
const facts = [
  ["100 % für die Forschung", "Die Startgebühren und Spenden fließen direkt in die Forschung zur Heilung von Querschnittlähmung."],
  ["Ein Lauf. Die ganze Welt.", "Alle Teilnehmer starten weltweit zur gleichen Zeit. Beim App Run kannst du von überall teilnehmen."],
  ["Das Catcher Car", "Es startet 30 Minuten nach dem Lauf und wird kontinuierlich schneller. Wenn es dich einholt, ist dein Lauf beendet."],
  ["Die App gehört dazu", "Die offizielle Wings for Life World Run App zeichnet deine Aktivität auf und begleitet dich während des Laufs."],
  ["Jeder Meter zählt", "Es gibt keine feste Ziellinie. Du läufst, rollst oder gehst so weit, wie du kannst."],
  ["Unser Team wächst", "Aus einer kleinen Gruppe ist über die Jahre eine engagierte Gemeinschaft geworden. Jeder gelaufene und gerollte Kilometer hilft dabei, Aufmerksamkeit und Unterstützung für die Rückenmarksforschung zu schaffen."],
  ["Eine weltweite Bewegung", "Menschen auf der ganzen Welt laufen, rollen und gehen gemeinsam für die Rückenmarksforschung. Jeder Beitrag zählt – unabhängig von Tempo, Strecke oder persönlicher Bestleistung."],
];

/**
 * Berechnet anhand der Scrollposition, welche Wissenswertes-Kachel aktiv ist.
 * Nur der Bereich dieser sieben Kacheln verwendet den Sticky-Scroll-Effekt.
 */
export function FactsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;

    if (!track || !stage) {
      return;
    }

    let animationFrame = 0;

    const updateActiveCard = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        const trackRect = track.getBoundingClientRect();
        const stageHeight = stage.getBoundingClientRect().height;
        const stickyOffset = window.innerHeight * (window.innerWidth < 640 ? 0.02 : 0.07);
        const scrollDistance = Math.max(1, trackRect.height - stageHeight);
        const travelled = stickyOffset - trackRect.top;
        const progress = Math.min(1, Math.max(0, travelled / scrollDistance));

        // Sechs gleich lange Übergänge führen nacheinander durch alle sieben Kacheln.
        const nextIndex = Math.min(
          facts.length - 1,
          Math.round(progress * (facts.length - 1)),
        );

        setActiveIndex((currentIndex) =>
          currentIndex === nextIndex ? currentIndex : nextIndex,
        );
      });
    };

    updateActiveCard();
    window.addEventListener("scroll", updateActiveCard, { passive: true });
    window.addEventListener("resize", updateActiveCard);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updateActiveCard);
      window.removeEventListener("resize", updateActiveCard);
    };
  }, []);

  return (
    <section id="wings-for-life" className="bg-[#f4f3ef] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/*
          Die Überschrift bleibt während der sieben Kacheln sichtbar.
          Die Scrollstrecke endet direkt nach der letzten Kachel; die folgenden
          Spenden- und Kontaktbereiche scrollen wieder ganz normal mit der Seite.
        */}
        <div
          ref={trackRef}
          className="relative mt-2 h-[616vh] min-h-[3640px] sm:h-[574vh]"
        >
          <div
            ref={stageRef}
            className="sticky top-[2vh] flex h-[88vh] min-h-[520px] flex-col sm:top-[7vh] sm:h-[82vh]"
          >
            <div className="mb-5 max-w-3xl shrink-0 sm:mb-7">
              <h2 className="text-4xl font-black tracking-tight text-[#082e45] sm:text-5xl lg:text-6xl">
                Mehr als ein Lauf.
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-7 text-[#53636a] sm:mt-4 sm:text-lg sm:leading-8">
                Der Wings for Life World Run verbindet Menschen auf der ganzen Welt. Sie laufen,
                rollen oder gehen für eine gemeinsame Mission: eine Heilung für Querschnittlähmung
                zu finden.
              </p>
            </div>

            <div className="relative min-h-0 flex-1">
              {facts.map(([title, content], index) => {
                const isActive = index === activeIndex;

                return (
                  <article
                    key={title}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-[#d9ded9] bg-white p-6 shadow-[0_8px_32px_rgba(8,46,69,0.07)] transition-[opacity,filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:p-9 lg:p-12 ${
                      isActive
                        ? "z-10 translate-y-0 scale-100 opacity-100 blur-0"
                        : "pointer-events-none z-0 translate-y-3 scale-[0.985] opacity-0 blur-xl motion-reduce:blur-0"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-[.18em] text-[#d91e50] sm:text-sm">
                        Wissenswertes
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#a2afaa] sm:text-base">
                        {String(index + 1).padStart(2, "0")} / {String(facts.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="my-auto py-6 sm:py-8">
                      <h3 className="max-w-4xl text-2xl font-black leading-tight tracking-tight text-[#082e45] sm:text-4xl lg:text-5xl">
                        {title}
                      </h3>
                      <p className="mt-4 max-w-3xl text-base leading-7 text-[#53636a] sm:mt-6 sm:text-lg sm:leading-8 lg:text-xl">
                        {content}
                      </p>
                    </div>

                    <div className="h-1 w-full overflow-hidden rounded-full bg-[#eef0ed]">
                      <div
                        className="h-full rounded-full bg-[#d91e50] transition-[width] duration-700 ease-out"
                        style={{ width: `${((index + 1) / facts.length) * 100}%` }}
                      />
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center justify-between pt-3 sm:pt-4">
              <div className="flex items-center gap-1.5" aria-label={`Kachel ${activeIndex + 1} von ${facts.length}`}>
                {facts.map(([title], index) => (
                  <span
                    key={title}
                    aria-hidden="true"
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      index === activeIndex ? "w-7 bg-[#d91e50]" : "w-1.5 bg-[#cbd0cc]"
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-xs font-semibold tabular-nums text-[#82908e]">
                {String(activeIndex + 1).padStart(2, "0")} / {String(facts.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-[#cbd0cc] pt-8 md:mt-14 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold text-[#082e45]">Du möchtest lieber spenden?</h3>
            <p className="mt-2 leading-7 text-[#53636a]">
              Auch ohne Teilnahme kannst du die Mission unterstützen. Schreib uns gerne.
            </p>
            <a
              className="mt-4 inline-block border-b border-[#d91e50] pb-1 font-semibold text-[#d91e50]"
              href="mailto:wfl_tower@t-online.de"
            >
              wfl_tower@t-online.de
            </a>
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#082e45]">Bleib in Verbindung</h3>
            <p className="mt-2 leading-7 text-[#53636a]">
              Weitere Einblicke und Neuigkeiten findest du auf Instagram.
            </p>
            <a
              className="mt-4 inline-flex items-center gap-2 border-b border-[#d91e50] pb-1 font-semibold text-[#d91e50]"
              href="https://www.instagram.com/thomas_sborn/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={17} /> @thomas_sborn
            </a>
          </div>
        </div>

        <p className="mt-10 max-w-4xl text-xs leading-5 text-[#6c797d]">
          Hinweis: Tower &amp; Friends ist eine private Gruppe. Jeder nimmt eigenverantwortlich am
          Wings for Life World Run teil. Das gemeinsame Treffen in Simmern ist keine offizielle
          Veranstaltung.
        </p>
      </div>
    </section>
  );
}
