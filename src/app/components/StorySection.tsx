// Persönliches Porträt und Pressefoto werden direkt aus dem Bilder-Ordner geladen.
const portraitImage = Object.values(import.meta.glob("../../assets/bilder/ich.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
}))[0] as string | undefined;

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
            <div className="mt-10 border-y border-[#cbd0cc] py-7">
              <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <h3 className="text-xl font-bold text-[#082e45]">Jahr für Jahr mehr bewegen.</h3>
                <p className="text-sm text-[#68777d]">Die Entwicklung von Tower & Friends</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-3">
                <div className="border-l-2 border-[#aeb9b6] pl-4">
                  <p className="text-2xl font-black text-[#082e45]">2021</p>
                  <p className="mt-1 text-sm leading-6 text-[#53636a]">Der Anfang – Thomas startet mit einer kleinen Gruppe.</p>
                </div>
                <div className="border-l-2 border-[#aeb9b6] pl-4">
                  <p className="text-2xl font-black text-[#082e45]">2025</p>
                  <p className="mt-1 text-sm leading-6 text-[#53636a]"><strong className="text-[#d91e50]">55 Aktive</strong><br />Über 3.000 € Spenden</p>
                </div>
                <div className="border-l-2 border-[#d91e50] pl-4">
                  <p className="text-2xl font-black text-[#082e45]">2026</p>
                  <p className="mt-1 text-sm leading-6 text-[#53636a]"><strong className="text-[#d91e50]">67 Aktive · +12</strong><br />Über 3.300 € Spenden – laut Presse knapp 3.500 €</p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-6 text-[#53636a]">Aus einer kleinen Gruppe ist eine Gemeinschaft mit inzwischen über 100 Mitgliedern geworden. Und wir möchten weiter wachsen.</p>
            </div>
          </div>
        </div>

        <section className="mt-14 grid gap-7 border-y border-[#cbd0cc] py-8 md:grid-cols-[.8fr_1.2fr] md:items-center" aria-labelledby="presse-heading">
          <div className="overflow-hidden bg-[#e8e8e2]">
            {pressImage ? (
              <img src={pressImage} alt="Zeitungsartikel über Tower & Friends: 3.500 Euro erlaufen und errollt" className="h-full max-h-[560px] w-full object-contain object-center" loading="lazy" />
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center p-6 text-sm text-[#65747a]">Zeitungsartikel wird geladen</div>
            )}
          </div>
          <div>
            <h3 id="presse-heading" className="text-3xl font-black tracking-tight text-[#082e45] sm:text-4xl">3.500 Euro erlaufen und errollt.</h3>
            <p className="mt-4 leading-7 text-[#53636a]">So berichtete die regionale Presse über den Wings for Life World Run 2026. Im Artikel werden außerdem 346.527 Teilnehmer aus 192 Nationen und 173 Ländern genannt. Ein schöner Rückblick auf das, was unser Team gemeinsam erreicht hat.</p>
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
