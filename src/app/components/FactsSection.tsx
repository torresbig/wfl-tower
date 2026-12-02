import { Instagram } from "lucide-react";

const facts = [
  ["100 % für die Forschung", "Die Startgebühren und Spenden fließen direkt in die Forschung zur Heilung von Querschnittlähmung."],
  ["Ein Lauf. Die ganze Welt.", "Alle Teilnehmer starten weltweit zur gleichen Zeit. Beim App Run kannst du von überall teilnehmen."],
  ["Das Catcher Car", "Es startet 30 Minuten nach dem Lauf und wird kontinuierlich schneller. Wenn es dich einholt, ist dein Lauf beendet."],
  ["Die App gehört dazu", "Die offizielle Wings for Life World Run App zeichnet deine Aktivität auf und begleitet dich während des Laufs."],
  ["Jeder Meter zählt", "Es gibt keine feste Ziellinie. Du läufst, rollst oder gehst so weit, wie du kannst."],
  ["Unser Team wächst", "Aus einer kleinen Gruppe ist über die Jahre eine engagierte Gemeinschaft geworden. Jeder gelaufene und gerollte Kilometer hilft dabei, Aufmerksamkeit und Unterstützung für die Rückenmarksforschung zu schaffen."],
  ["Eine weltweite Bewegung", "Menschen auf der ganzen Welt laufen, rollen und gehen gemeinsam für die Rückenmarksforschung. Jeder Beitrag zählt – unabhängig von Tempo, Strecke oder persönlicher Bestleistung."],
];

// Jahresrückblicke mit den vom Team bestätigten Ergebnissen.
const yearlyResults = [
  { year: "2026", rank: "227", members: "58", distance: "662,95 km", donations: "3.458,68 €" },
  { year: "2025", rank: "267", members: "55", distance: "661,75 km", donations: "3.103 €" },
  { year: "2024", rank: "386", members: "41", distance: "419,97 km", donations: "2.241 €" },
  { year: "2023", rank: "859", members: "20", distance: "193,80 km", donations: "1.695 €" },
];

const pressImage = Object.values(import.meta.glob("../../assets/bilder/artikel_zeitung_2026.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
}))[0] as string | undefined;

export function FactsSection() {
  return (
    <section id="wings-for-life" className="bg-[#f4f3ef] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#082e45] sm:text-6xl">Mehr als ein Lauf.</h2>
          <p className="mt-5 text-lg leading-8 text-[#53636a]">Der Wings for Life World Run verbindet Menschen auf der ganzen Welt. Sie laufen, rollen oder gehen für eine gemeinsame Mission: eine Heilung für Querschnittlähmung zu finden.</p>
        </div>
        <section className="mt-20 border-t border-[#cbd0cc] pt-12" aria-labelledby="annual-results-heading">
          <div className="mb-9 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.22em] text-[#d91e50]">Unsere Entwicklung seit 2021</p>
            <h3 id="annual-results-heading" className="mt-3 text-3xl font-black tracking-tight text-[#082e45] sm:text-4xl">Gemeinsam Jahr für Jahr mehr bewegen.</h3>
            <p className="mt-4 leading-7 text-[#53636a]">Tower & Friends ist 2021 gestartet. Hier zeigen wir die Jahresergebnisse, für die uns vollständige und bestätigte Zahlen vorliegen. Die Entwicklung begann schon früher – die Übersicht wird mit weiteren Jahresdaten ergänzt.</p>
          </div>

          <article className="overflow-hidden rounded-2xl border border-[#d9ded9] bg-white shadow-[0_2px_12px_rgba(8,46,69,0.045)]">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#e5e8e4] px-6 py-5 sm:px-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d91e50]">Aktuellstes Ergebnis</p>
                <h4 className="mt-1 text-4xl font-black tracking-tight text-[#082e45] sm:text-5xl">2026</h4>
              </div>
              <p className="text-sm font-semibold text-[#53636a]">Globaler Teamrang <span className="ml-1 text-xl font-black tabular-nums text-[#082e45]">#227</span></p>
            </div>
            <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]">
              <div className="grid grid-cols-2 gap-x-5 gap-y-7 p-6 sm:gap-x-8 sm:gap-y-8 sm:p-8 lg:content-center lg:p-10">
                <div className="border-l-2 border-[#d91e50] pl-4">
                  <p className="text-3xl font-black tabular-nums text-[#082e45] sm:text-4xl">58</p>
                  <p className="mt-1 text-sm text-[#68777d]">Aktive Mitglieder</p>
                </div>
                <div className="border-l-2 border-[#d91e50] pl-4">
                  <p className="text-3xl font-black tabular-nums text-[#082e45] sm:text-4xl">662,95</p>
                  <p className="mt-1 text-sm text-[#68777d]">Gemeinsam erreichte Kilometer</p>
                </div>
                <div className="col-span-2 border-t border-[#e5e8e4] pt-5">
                  <p className="text-3xl font-black tabular-nums text-[#d91e50] sm:text-4xl">3.458,68 €</p>
                  <p className="mt-1 text-sm text-[#68777d]">Gesammelte Spenden</p>
                </div>
              </div>
              <div className="flex min-h-[280px] items-center justify-center bg-[#f0f0eb] p-4 sm:p-6 lg:min-h-[360px]">
                {pressImage ? (
                  <img src={pressImage} alt="Zeitungsbericht über den Wings for Life World Run und Tower & Friends 2026" className="max-h-[500px] w-full object-contain" loading="lazy" />
                ) : (
                  <p className="p-8 text-center text-sm text-[#65747a]">Der Zeitungsartikel zum Jahresrückblick 2026 wird hier angezeigt.</p>
                )}
              </div>
            </div>
          </article>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {yearlyResults.filter((result) => result.year !== "2026").map((result) => (
              <article key={result.year} className="rounded-xl border border-[#d9ded9] bg-white p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <h4 className="text-3xl font-black text-[#082e45]">{result.year}</h4>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#d91e50]">Rang #{result.rank}</span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5">
                  <div><p className="text-xl font-bold tabular-nums text-[#082e45]">{result.members}</p><p className="mt-1 text-xs text-[#68777d]">Aktive Mitglieder</p></div>
                  <div><p className="text-xl font-bold tabular-nums text-[#082e45]">{result.distance}</p><p className="mt-1 text-xs text-[#68777d]">Kilometer</p></div>
                  <div className="col-span-2 border-t border-[#e5e8e4] pt-4"><p className="text-2xl font-black tabular-nums text-[#d91e50]">{result.donations}</p><p className="mt-1 text-xs text-[#68777d]">Gesammelte Spenden</p></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([title, content], index) => (
            <article
              key={title}
              className="group flex h-full flex-col rounded-xl border border-[#d9ded9] bg-white p-6 shadow-[0_2px_10px_rgba(8,46,69,0.035)] transition duration-200 hover:-translate-y-0.5 hover:border-[#c5cfca] hover:shadow-[0_8px_24px_rgba(8,46,69,0.07)] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[.18em] text-[#d91e50]">Wissenswertes</span>
                <span className="font-mono text-sm font-semibold tabular-nums text-[#a2afaa]">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-xl font-bold leading-snug text-[#082e45]">{title}</h3>
              <p className="mt-3 flex-1 leading-7 text-[#53636a]">{content}</p>
              <div className="mt-6 h-px w-10 bg-[#d91e50]/70 transition-all duration-200 group-hover:w-16" />
            </article>
          ))}
        </div>
        <div className="mt-14 grid gap-8 border-t border-[#cbd0cc] pt-8 md:grid-cols-2">
          <div><h3 className="text-xl font-bold text-[#082e45]">Du möchtest lieber spenden?</h3><p className="mt-2 leading-7 text-[#53636a]">Auch ohne Teilnahme kannst du die Mission unterstützen. Schreib uns gerne.</p><a className="mt-4 inline-block border-b border-[#d91e50] pb-1 font-semibold text-[#d91e50]" href="mailto:wfl_tower@t-online.de">wfl_tower@t-online.de</a></div>
          <div><h3 className="text-xl font-bold text-[#082e45]">Bleib in Verbindung</h3><p className="mt-2 leading-7 text-[#53636a]">Weitere Einblicke und Neuigkeiten findest du auf Instagram.</p><a className="mt-4 inline-flex items-center gap-2 border-b border-[#d91e50] pb-1 font-semibold text-[#d91e50]" href="https://www.instagram.com/thomas_sborn/" target="_blank" rel="noopener noreferrer"><Instagram size={17} /> @thomas_sborn</a></div>
        </div>
        <p className="mt-10 max-w-4xl text-xs leading-5 text-[#6c797d]">Hinweis: Tower & Friends ist eine private Gruppe. Jeder nimmt eigenverantwortlich am Wings for Life World Run teil. Das gemeinsame Treffen in Simmern ist keine offizielle Veranstaltung.</p>
      </div>
    </section>
  );
}
