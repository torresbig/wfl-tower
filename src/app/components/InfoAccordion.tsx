const entries = [
  {
    title: "Was ist der Wings for Life World Run?",
    body: <>Der Wings for Life World Run ist ein weltweit synchron stattfindender Lauf, bei dem alle Teilnehmer zur selben Zeit starten – unabhängig davon, in welchem Land sie sich befinden. Es gibt keine feste Distanz und keine Ziellinie. Stattdessen läufst, rollst oder gehst du so weit, wie du kannst, bis dich das Catcher Car einholt. Beim App Run wird deine Aktivität über die offizielle App auf dem Handy erfasst. So kannst du von überall auf der Welt teilnehmen; du musst nicht in Simmern vor Ort sein.</>,
  },
  {
    title: "Das Catcher Car – die mobile Ziellinie",
    body: <ul className="list-disc space-y-2 pl-5"><li>Startet 30 Minuten nach dem offiziellen Laufstart.</li><li>Beginnt langsam und erhöht kontinuierlich die Geschwindigkeit.</li><li>Sobald es dich überholt, ist dein persönlicher Lauf beendet.</li><li>Dadurch hat jeder Teilnehmer sein eigenes Ziel – abhängig von Tempo und Ausdauer.</li></ul>,
  },
  {
    title: "Wer kann teilnehmen?",
    body: <>Der Lauf ist offen für Hobbyläufer, Profis, Rollstuhlfahrer, Walker und komplette Anfänger. Alle starten gemeinsam und werden gleich behandelt. Genau das macht das Event besonders inklusiv.</>,
  },
  {
    title: "Wie funktioniert der App Run?",
    body: <ol className="list-decimal space-y-2 pl-5"><li><strong>Start:</strong> Weltweiter Start zur gleichen Uhrzeit. Du läufst, gehst oder rollst in deinem eigenen Tempo.</li><li><strong>30 Minuten später:</strong> Das Catcher Car setzt sich in Bewegung.</li><li><strong>Während des Rennens:</strong> Du versuchst, so weit wie möglich zu kommen, bevor das Auto dich einholt.</li><li><strong>Ende:</strong> Sobald das Catcher Car dich erreicht, ist dein Lauf vorbei. Deine Distanz wird automatisch erfasst.</li></ol>,
  },
];

export function InfoAccordion() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d91e50]">Gut zu wissen</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#082e45] sm:text-5xl">So funktioniert<br />der World Run.</h2>
          <p className="mt-5 max-w-sm leading-7 text-[#53636a]">Die wichtigsten Fragen zum Format, zum Catcher Car und zur Teilnahme. Öffne einfach den Punkt, der dich interessiert.</p>
        </div>
        <div className="border-t border-[#cbd0cc]">
          {entries.map((entry, index) => (
            <details key={entry.title} className="group border-b border-[#cbd0cc] py-5" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-bold text-[#082e45] marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d91e50]">
                <span>{entry.title}</span><span className="text-2xl font-light text-[#d91e50] transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <div className="max-w-2xl pt-4 leading-7 text-[#53636a]">{entry.body}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
