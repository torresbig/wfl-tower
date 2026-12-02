// Persönliches Porträt und Pressefoto werden direkt aus dem Bilder-Ordner geladen.
const portraitImage = Object.values(import.meta.glob("../../assets/bilder/ich.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
}))[0] as string | undefined;

// Frühere Jahresergebnisse mit den vom Team bestätigten Zahlen.
const pastYearResults = [
  { year: "2025", rank: "267", members: "55", distance: "661,75 km", donations: "3.103 €" },
  { year: "2024", rank: "386", members: "41", distance: "419,97 km", donations: "2.241 €" },
  { year: "2023", rank: "859", members: "20", distance: "193,80 km", donations: "1.695 €" },
];

// Zeitungsbericht zum Team-Ergebnis 2026.
const pressImage = Object.values(import.meta.glob("../../assets/bilder/artikel_zeitung_2026.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
}))[0] as string | undefined;

export function StorySection() {
  return (
    <section id="geschichte" className="bg-[#f4f3ef] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          
          <h2 className="mt-4 text-4xl font-black tracking-tight text-[#082e45] sm:text-6xl">Eine Idee. Viele Menschen. Ein gemeinsames Ziel.</h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div>
            {portraitImage ? (
              <img src={portraitImage} alt="Thomas von Tower & Friends" className="aspect-[4/5] w-full object-cover object-center" />
            ) : (
              <div className="flex aspect-[4/5] items-center justify-center bg-[#e2e7e4] text-sm text-[#415762]">Porträt wird geladen</div>
            )}
            <p className="mt-3 text-xs text-[#66747a]">Thomas – Initiator von Tower & Friends.</p>
          </div>

          <div className="pt-1">
            <p className="text-2xl font-semibold leading-snug text-[#082e45]">„Seit meinem Unfall 2015 hat sich mein Leben verändert. Aber eine Sache ist geblieben: Ich möchte etwas bewegen.“</p>
            <div className="mt-7 space-y-5 text-base leading-8 text-[#45545b]">
              <p><strong className="text-[#082e45]">Hallo, ich bin Thomas.</strong> Seit einem Motorradunfall im Jahr 2015 bin ich querschnittgelähmt. 2021 bin ich mit einer kleinen Gruppe beim Wings for Life World Run gestartet. Aus diesem Anfang ist Tower & Friends gewachsen.</p>
              <p>Heute kommen Menschen aus der Region und darüber hinaus zusammen. Wir laufen, rollen oder gehen – jede und jeder auf die eigene Weise. Was uns verbindet, ist die Unterstützung der Rückenmarksforschung und die Freude daran, gemeinsam etwas auf die Beine zu stellen.</p>
              <p>Der gemeinsame Treffpunkt ist Simmern im Hunsrück. Wer nicht vor Ort sein kann, kann als Teil des Teams trotzdem beim App Run von überall auf der Welt teilnehmen.</p>
            </div>
          </div>
        </div>

        <section className="mt-14 border-t border-[#cbd0cc] pt-8" aria-labelledby="annual-results-heading">
          <div className="mb-6 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d91e50]">Unsere Entwicklung seit 2021</p>
            <h3 id="annual-results-heading" className="mt-2 text-2xl font-black tracking-tight text-[#082e45] sm:text-3xl">Unsere Jahresergebnisse</h3>
            <p className="mt-3 leading-7 text-[#53636a]">Tower & Friends ist 2021 gestartet. Hier findest du die Ergebnisse der Jahre, für die uns vollständige und bestätigte Zahlen vorliegen.</p>
          </div>

          <article className="overflow-hidden rounded-xl border border-[#d9ded9] bg-white shadow-[0_2px_12px_rgba(8,46,69,0.045)]">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#e5e8e4] px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d91e50]">Aktuellstes Ergebnis</p>
                <h4 className="mt-1 text-4xl font-black tracking-tight text-[#082e45] sm:text-5xl">2026</h4>
              </div>
              <p className="text-sm font-semibold text-[#53636a]">Globaler Teamrang <span className="ml-1 text-xl font-black tabular-nums text-[#082e45]">#227</span></p>
            </div>
            <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]">
              <div className="grid grid-cols-2 gap-x-5 gap-y-6 p-5 sm:gap-x-8 sm:p-7 lg:content-center lg:p-8">
                <div className="border-l-2 border-[#d91e50] pl-4">
                  <p className="text-3xl font-black tabular-nums text-[#082e45] sm:text-4xl">58</p>
                  <p className="mt-1 text-sm text-[#68777d]">Aktive Mitglieder</p>
                </div>
                <div className="border-l-2 border-[#d91e50] pl-4">
                  <p className="text-3xl font-black tabular-nums text-[#082e45] sm:text-4xl">662,95</p>
                  <p className="mt-1 text-sm text-[#68777d]">Gemeinsam erreichte Kilometer</p>
                </div>
                <div className="col-span-2 border-t border-[#e5e8e4] pt-4">
                  <p className="text-3xl font-black tabular-nums text-[#d91e50] sm:text-4xl">3.458,68 €</p>
                  <p className="mt-1 text-sm text-[#68777d]">Gesammelte Spenden</p>
                </div>
              </div>
              <div className="flex min-h-[240px] items-center justify-center bg-[#f0f0eb] p-4 sm:p-5 lg:min-h-[320px]">
                {pressImage ? (
                  <img src={pressImage} alt="Zeitungsbericht über den Wings for Life World Run und Tower & Friends 2026" className="max-h-[440px] w-full object-contain" loading="lazy" />
                ) : (
                  <p className="p-8 text-center text-sm text-[#65747a]">Der Zeitungsartikel zum Jahresrückblick 2026 wird hier angezeigt.</p>
                )}
              </div>
            </div>
          </article>
        </section>

        <section className="mt-5" aria-labelledby="past-results-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d91e50]">Frühere Jahre</p>
              <h3 id="past-results-heading" className="mt-2 text-2xl font-black tracking-tight text-[#082e45] sm:text-3xl">2025, 2024 und 2023</h3>
            </div>
            <p className="text-xs text-[#68777d]">Weitere Zahlen folgen.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {pastYearResults.map((result) => (
              <article key={result.year} className="rounded-lg border border-[#d9ded9] bg-white px-4 py-4 sm:px-5">
                <div className="flex items-center justify-between border-b border-[#e5e8e4] pb-2">
                  <h4 className="text-2xl font-black tabular-nums text-[#082e45]">{result.year}</h4>
                  <span className="text-xs font-semibold text-[#d91e50]">Rang #{result.rank}</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div><p className="text-lg font-bold tabular-nums text-[#082e45]">{result.members}</p><p className="text-[11px] leading-tight text-[#68777d]">Mitglieder</p></div>
                  <div><p className="text-lg font-bold tabular-nums text-[#082e45]">{result.distance.replace(" km", "")}</p><p className="text-[11px] leading-tight text-[#68777d]">Kilometer</p></div>
                  <div><p className="text-lg font-bold tabular-nums text-[#d91e50]">{result.donations}</p><p className="text-[11px] leading-tight text-[#68777d]">Spenden</p></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-20 grid gap-10 bg-[#082e45] p-7 text-white sm:p-10 lg:grid-cols-[1fr_1fr] lg:p-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#ff7894]">Unser Treffpunkt</p>
            <h3 className="mt-4 text-3xl font-black sm:text-4xl">Schinderhannesradweg, Simmern</h3>
            <p className="mt-5 max-w-lg leading-7 text-white/75">Hier treffen wir uns zum gemeinsamen Start. Nach dem Lauf geht es – wenn es der Ablauf erlaubt – gemeinsam weiter zum Durchatmen, Austauschen und Feiern.</p>
            <a className="mt-7 inline-flex border-b border-[#ff7894] pb-1 text-sm font-bold text-[#ff9ab0] hover:text-white" href="https://www.google.com/maps/dir/?api=1&destination=49.9783951,7.5110275" target="_blank" rel="noopener noreferrer">Route mit Google Maps planen →</a>
          </div>
          <div className="min-h-[280px] overflow-hidden bg-[#173f55]">
            <iframe title="Treffpunkt von Tower & Friends in Simmern" width="100%" height="320" loading="lazy" src="https://maps.google.com/maps?q=49.9783951,7.5110275&t=&z=16&ie=UTF8&iwloc=&output=embed" className="h-full min-h-[280px] w-full border-0" />
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="border-t-2 border-[#d91e50] bg-white p-7">
            
            <h3 className="mt-3 text-2xl font-bold text-[#082e45]">Gemeinsam statt allein</h3>
            <p className="mt-3 leading-7 text-[#53636a]">Nach dem Lauf ist Zeit für Gespräche, Essen und ein gemütliches Beisammensein. Die After-Run-Runde am Simmersee gehört für viele zum Teamtag dazu.</p>
          </div>
          <div className="border-t-2 border-[#082e45] bg-white p-7">
            
            <h3 className="mt-3 text-2xl font-bold text-[#082e45]">Laufen, rollen oder gehen</h3>
            <p className="mt-3 leading-7 text-[#53636a]">Ob Laufprofi, Anfänger, Walker oder Rollstuhlfahrer: Bei Tower & Friends zählt nicht das Tempo, sondern dass wir gemeinsam ein Zeichen setzen.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
