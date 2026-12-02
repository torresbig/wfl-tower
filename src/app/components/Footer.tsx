import { Instagram } from "lucide-react";
import { teamJoinUrl, registrationDate, formatDateShort } from "../constants";

export function Footer() {
  const registrationOpen = new Date() >= registrationDate;
  return (
    <footer id="kontakt" className="bg-[#041f31] px-5 py-12 text-white sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <a href="#start" className="text-xl font-black tracking-tight">TOWER <span className="text-[#ff7894]">&</span> FRIENDS</a>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/65">Gemeinsam laufen, rollen und gehen – für die, die es nicht können. Zuhause im Hunsrück, verbunden mit Menschen überall auf der Welt.</p>
          <p className="mt-5 text-sm text-white/50">Simmern · Hunsrück</p>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <a href="mailto:wfl_tower@t-online.de" className="text-sm font-semibold hover:text-[#ff91a9]">wfl_tower@t-online.de</a>
          <a href="https://www.instagram.com/thomas_sborn/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-[#ff91a9]"><Instagram size={17} /> @thomas_sborn</a>
          {registrationOpen ? <a href={teamJoinUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-[#ff91a9] hover:text-white">Jetzt dem Team beitreten →</a> : <span className="text-sm text-white/50">Anmeldung ab {formatDateShort(registrationDate)}</span>}
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-white/15 pt-5 text-xs text-white/40 sm:flex-row sm:justify-between"><span>© {new Date().getFullYear()} Tower & Friends</span><span>Private Teamgemeinschaft · Kein offizielles Event</span></div>
    </footer>
  );
}
