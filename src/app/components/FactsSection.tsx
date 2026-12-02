import { Instagram } from "lucide-react";

const facts = [
  ["100 % für die Forschung", "Die Startgebühren und Spenden fließen direkt in die Forschung zur Heilung von Querschnittlähmung."],
  ["Ein Lauf. Die ganze Welt.", "Alle Teilnehmer starten weltweit zur gleichen Zeit. Beim App Run kannst du von überall teilnehmen."],
  ["Das Catcher Car", "Es startet 30 Minuten nach dem Lauf und wird kontinuierlich schneller. Wenn es dich einholt, ist dein Lauf beendet."],
  ["Die App gehört dazu", "Die offizielle Wings for Life World Run App zeichnet deine Aktivität auf und begleitet dich während des Laufs."],
  ["Jeder Meter zählt", "Es gibt keine feste Ziellinie. Du läufst, rollst oder gehst so weit, wie du kannst."],
  ["Unser Wachstum", "2025 waren 55 Menschen aus unserem Team aktiv, 2026 bereits 67 – ein Plus von 12 Teilnehmern. Auch die Spendensumme stieg von über 3.000 € auf über 3.300 €; der Pressebericht nennt knapp 3.500 €."],
  ["Weltweiter Impact 2026", "Die bisherige Website nannte 346.526 Teilnehmer (+35.807) und 9,2 Millionen Euro (+500.000 €) für die Rückenmarksforschung. Der regionale Pressebericht nennt 346.527 Teilnehmer – daher hier bewusst gerundet: rund 346.500."],
];

export function FactsSection() {
  return (
    <section id="wings-for-life" className="bg-[#f4f3ef] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#082e45] sm:text-6xl">Mehr als ein Lauf.</h2>
          <p className="mt-5 text-lg leading-8 text-[#53636a]">Der Wings for Life World Run verbindet Menschen auf der ganzen Welt. Sie laufen, rollen oder gehen für eine gemeinsame Mission: eine Heilung für Querschnittlähmung zu finden.</p>
        </div>
        <div className="mt-14 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          {facts.map(([title, content], index) => (
            <article key={title} className="border-t border-[#aeb9b6] pt-5">
              <p className="text-xs font-bold tabular-nums text-[#d91e50]">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-bold text-[#082e45]">{title}</h3>
              <p className="mt-3 leading-7 text-[#53636a]">{content}</p>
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
