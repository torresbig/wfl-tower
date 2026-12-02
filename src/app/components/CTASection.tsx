import { teamJoinUrl, registrationDate, formatDateShort } from "../constants";

interface CTASectionProps { variant?: "primary" | "secondary"; }

export function CTASection({ variant = "primary" }: CTASectionProps) {
  const registrationOpen = new Date() >= registrationDate;
  const formattedRegDate = formatDateShort(registrationDate);

  if (variant === "secondary") {
    return (
      <section id="mitmachen" className="bg-white px-5 py-14 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 border-y border-[#cbd0cc] py-8 sm:flex-row sm:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#d91e50]">Du bist willkommen</p><h2 className="mt-2 text-2xl font-bold text-[#082e45]">Lass uns gemeinsam Geschichte schreiben.</h2></div>
          {registrationOpen ? <a href={teamJoinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#e51f55] px-7 font-bold text-white transition hover:bg-[#c81748]">Zum Team →</a> : <span className="text-sm font-semibold text-[#53636a]">Anmeldung ab {formattedRegDate}</span>}
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#082e45] px-5 py-24 text-white sm:px-8 lg:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs font-bold uppercase tracking-[.28em] text-[#ff91a9]">Tower & Friends · Simmern</p>
        <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">Sei dabei. Auf deine Art.</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">Ob du läufst, rollst, gehst oder die Mission mit einer Spende unterstützt – jeder Beitrag zählt.</p>
        <div className="mt-9">{registrationOpen ? <a href={teamJoinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#e51f55] px-9 text-base font-bold text-white transition hover:bg-[#c81748]">Jetzt dem Team beitreten <span className="ml-3">→</span></a> : <p className="text-sm text-white/75">Die Anmeldung öffnet am {formattedRegDate}.</p>}</div>
      </div>
    </section>
  );
}
