import { useState } from "react";

export function StorySection() {
  const [portraitExpanded, setPortraitExpanded] = useState(false);

  return (
    <section id="geschichte" className="bg-[#f4f3ef] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d91e50]">Die Menschen hinter dem Team</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight text-[#082e45] sm:text-6xl">Eine Idee. Viele Menschen. Ein gemeinsames Ziel.</h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div>
            <button type="button" onClick={() => setPortraitExpanded(!portraitExpanded)} aria-expanded={portraitExpanded} className="group relative block w-full overflow-hidden bg-[#dce2e1] text-left">
              <div className={`flex aspect-[4/5] flex-col items-center justify-center border border-dashed border-[#71858c] px-8 text-center transition ${portraitExpanded ? "bg-[#d0dad8]" : "bg-[#e2e7e4]"}`}>
                <span className="text-6xl font-black tracking-tight text-[#0a344b]/20">TS</span>
                <span className="mt-5 text-sm font-bold uppercase tracking-[.18em] text-[#0a344b]">Platz für dein Porträt</span>
                <span className="mt-2 max-w-xs text-sm leading-relaxed text-[#415762]">Hier kommt später ein persönliches Foto von Thomas hin. Der Platzhalter lässt sich dann einfach ersetzen.</span>
                <span className="mt-6 border-b border-[#d91e50] pb-1 text-xs font-bold uppercase tracking-wider text-[#d91e50]">Platzhalter {portraitExpanded ? "schließen" : "ansehen"}</span>
              </div>
            </button>
            <p className="mt-3 text-xs text-[#66747a]">Persönliches Foto folgt.</p>
          </div>

          <div className="pt-1">
            <p className="text-2xl font-semibold leading-snug text-[#082e45]">„Seit meinem Unfall 2015 hat sich mein Leben verändert. Aber eine Sache ist geblieben: Ich möchte etwas bewegen.“</p>
            <div className="mt-7 space-y-5 text-base leading-8 text-[#45545b]">
              <p><strong className="text-[#082e45]">Hallo, ich bin Thomas.</strong> Seit einem Motorradunfall im Jahr 2015 bin ich querschnittgelähmt. 2021 bin ich mit einer kleinen Gruppe beim Wings for Life World Run gestartet. Aus diesem Anfang ist Tower & Friends gewachsen.</p>
              <p>Heute kommen Menschen aus der Region und darüber hinaus zusammen. Wir laufen, rollen oder gehen – jede und jeder auf die eigene Weise. Was uns verbindet, ist die Unterstützung der Rückenmarksforschung und die Freude daran, gemeinsam etwas auf die Beine zu stellen.</p>
              <p>Der gemeinsame Treffpunkt ist Simmern im Hunsrück. Wer nicht vor Ort sein kann, kann als Teil des Teams trotzdem beim App Run von überall auf der Welt teilnehmen.</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 border-y border-[#cbd0cc] py-6 sm:grid-cols-3">
              <div><p className="text-4xl font-black tracking-tight text-[#d91e50]">2021</p><p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#53636a]">Unser Start</p></div>
              <div><p className="text-4xl font-black tracking-tight text-[#d91e50]">67</p><p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#53636a]">Aktive 2026</p></div>
              <div className="col-span-2 sm:col-span-1"><p className="text-4xl font-black tracking-tight text-[#d91e50]">3.500 €</p><p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#53636a]">Spenden 2026, laut Pressebericht</p></div>
            </div>
          </div>
        </div>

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
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d91e50]">Nach dem Lauf</p>
            <h3 className="mt-3 text-2xl font-bold text-[#082e45]">Gemeinsam statt allein</h3>
            <p className="mt-3 leading-7 text-[#53636a]">Nach dem Lauf ist Zeit für Gespräche, Essen und ein gemütliches Beisammensein. Die After-Run-Runde am Simmersee gehört für viele zum Teamtag dazu.</p>
          </div>
          <div className="border-t-2 border-[#082e45] bg-white p-7">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d91e50]">Offen für alle</p>
            <h3 className="mt-3 text-2xl font-bold text-[#082e45]">Laufen, rollen oder gehen</h3>
            <p className="mt-3 leading-7 text-[#53636a]">Ob Laufprofi, Anfänger, Walker oder Rollstuhlfahrer: Bei Tower & Friends zählt nicht das Tempo, sondern dass wir gemeinsam ein Zeichen setzen.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
