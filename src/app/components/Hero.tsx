import { useEffect, useState } from "react";
import { teamJoinUrl, registrationDate, raceDate, formatDateShort, formatDateTimeShort } from "../constants";
import wingsForLifeLogo from "../../assets/bilder/logo_trans.png";

// Alle vorhandenen Headerbilder automatisch erfassen. Beim vollständigen Seitenaufruf
// wird genau eines zufällig ausgewählt; weitere Headerbilder benötigen keine Codeänderung.
const headerPhotos = Object.entries(import.meta.glob("../../assets/bilder/header*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
})) as Array<[string, string]>;
const heroPhoto = headerPhotos.length > 0
  ? headerPhotos[Math.floor(Math.random() * headerPhotos.length)][1]
  : undefined;
const rotatingMessages = [
  "Beim App Run kannst du von überall auf der Welt teilnehmen – du musst nicht in Simmern sein.",
  "Gemeinsam laufen, rollen oder gehen wir für die, die es nicht können.",
  "100 % der Startgebühren und Spenden fließen in die Forschung.",
  "Das Catcher Car startet 30 Minuten nach dir und wird immer schneller.",
  "Du möchtest nicht mitlaufen? Du kannst Tower & Friends auch mit einer Spende unterstützen.",
  "Unser Treffen in Simmern ist privat. Jeder nimmt eigenverantwortlich am World Run teil.",
];

export function Hero() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [messageIndex, setMessageIndex] = useState(0);
  const registrationOpen = new Date() >= registrationDate;

  useEffect(() => {
    const messageTimer = window.setInterval(() => {
      setMessageIndex((current) => (current + 1) % rotatingMessages.length);
    }, 5500);
    return () => window.clearInterval(messageTimer);
  }, []);

  useEffect(() => {
    const update = () => {
      const remaining = Math.max(0, raceDate.getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(remaining / 86400000),
        hours: Math.floor((remaining % 86400000) / 3600000),
        minutes: Math.floor((remaining % 3600000) / 60000),
        seconds: Math.floor((remaining % 60000) / 1000),
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header id="start" className="relative isolate min-h-[92svh] overflow-hidden bg-[#062d45] text-white">
      {heroPhoto && <img src={heroPhoto} alt="Tower & Friends gemeinsam beim Wings for Life World Run" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" fetchPriority="high" />}
      <div className="absolute inset-0 -z-10 bg-[#031d30]/75" />
      <div className="mx-auto flex min-h-[92svh] max-w-7xl flex-col px-5 pb-12 pt-5 sm:px-8 lg:px-12">
        <nav aria-label="Hauptnavigation" className="flex items-center justify-between border-b border-white/20 pb-5">
          <a href="#start" className="text-lg font-black tracking-tight">TOWER <span className="text-[#ef315e]">&</span> FRIENDS</a>
          <div className="hidden items-center gap-8 text-sm font-semibold text-white/85 md:flex">
            <a className="transition hover:text-white" href="#geschichte">Unsere Geschichte</a>
            <a className="transition hover:text-white" href="#galerie">Einblicke</a>
            <a className="transition hover:text-white" href="#wings-for-life">Der World Run</a>
            <a className="transition hover:text-white" href="#kontakt">Kontakt</a>
          </div>
          <a href="#mitmachen" className="rounded-md border border-white/60 px-4 py-2 text-sm font-semibold transition hover:bg-white hover:text-[#062d45]">Mitmachen</a>
        </nav>

        <div className="flex flex-1 items-center py-12 md:py-16">
          <div className="flex w-full flex-col gap-8 md:flex-row md:items-center md:gap-12">
            <div className="order-2 min-w-0 max-w-3xl flex-1 md:order-1">
              {/* Auf Mobilgeräten steht das Logo kompakt neben der Überschrift. */}
              <div className="flex items-start gap-3 md:block">
                <h1 className="min-w-0 max-w-3xl flex-1 text-4xl font-black leading-[.98] tracking-[-.045em] sm:text-6xl lg:text-8xl">Laufen. Rollen.<br /><span className="text-[#ff7894]">Hoffnung bewegen.</span></h1>
                <img
                  src={wingsForLifeLogo}
                  alt="Wings for Life World Run"
                  className="mt-1 block w-[76px] shrink-0 drop-shadow-2xl sm:w-[88px] md:hidden"
                  loading="eager"
                />
              </div>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">Wir sind Tower & Friends. Eine Gemeinschaft, die beim Wings for Life World Run gemeinsam an den Start geht – für alle, die selbst nicht laufen können.</p>
              <p aria-live="polite" className="mt-5 min-h-12 max-w-xl border-l-2 border-[#ff7894] pl-4 text-sm leading-6 text-white/75">{rotatingMessages[messageIndex]}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                {registrationOpen ? (
                  <a href={teamJoinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#e51f55] px-8 font-bold text-white transition hover:bg-[#c81748]">Jetzt dem Team beitreten <span className="ml-3" aria-hidden="true">→</span></a>
                ) : (
                  <div className="rounded-full bg-white/15 px-7 py-4 text-center font-semibold">Anmeldung ab {formatDateShort(registrationDate)}</div>
                )}
                <a href="#geschichte" className="inline-flex min-h-14 items-center justify-center rounded-md border border-white/55 px-8 font-semibold transition hover:bg-white/10">Unsere Geschichte entdecken</a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/25 pt-6">
                <div><p className="text-xs uppercase tracking-widest text-white/65">Nächster Lauf</p><p className="mt-1 text-lg font-bold">9. Mai 2027</p></div>
                <div><p className="text-xs uppercase tracking-widest text-white/65">Start</p><p className="mt-1 text-lg font-bold">{formatDateTimeShort(raceDate).split("•")[1]?.trim() ?? "13:00 Uhr"}</p></div>
                <div><p className="text-xs uppercase tracking-widest text-white/65">Noch</p><p className="mt-1 text-lg font-bold tabular-nums">{timeLeft.days} Tage · {String(timeLeft.hours).padStart(2,"0")}:{String(timeLeft.minutes).padStart(2,"0")}:{String(timeLeft.seconds).padStart(2,"0")}</p></div>
              </div>
            </div>

            {/* Desktop-Position bleibt rechts; nur die weiße Kachel wird entfernt. */}
            <div className="order-1 hidden w-[30%] shrink-0 justify-center md:order-2 md:flex">
              <img
                src={wingsForLifeLogo}
                alt="Wings for Life World Run"
                className="block h-auto w-full max-w-[308px] drop-shadow-2xl"
                loading="eager"
              />
            </div>
          </div>
        </div>
        <a href="#geschichte" className="self-start text-xs font-semibold uppercase tracking-[.25em] text-white/70 hover:text-white">Weiter entdecken ↓</a>
      </div>
    </header>
  );
}
