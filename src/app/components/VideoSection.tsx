import { useEffect, useRef } from "react";
import whatisVideo from "../../assets/video/whatis.mp4";
import missionVideo from "../../assets/video/mission.mp4";

interface VideoSectionProps {
  variant?: "whatis" | "mission";
}

export function VideoSection({ variant = "whatis" }: VideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isWhatIs = variant === "whatis";
  const video = isWhatIs ? whatisVideo : missionVideo;
  const title = isWhatIs ? "Der Wings for Life World Run" : "Die Mission dahinter";
  const description = isWhatIs
    ? "Ein weltweiter Lauf ohne Ziellinie – das Catcher Car bestimmt, wie weit du kommst."
    : "Gemeinsam laufen, rollen und gehen wir für die, die es nicht können.";

  useEffect(() => {
    const element = videoRef.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) element.play().catch(() => undefined);
        else element.pause();
      });
    }, { threshold: 0.55 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={isWhatIs ? "bg-[#082e45] px-5 py-20 text-white sm:px-8 lg:py-28" : "bg-[#f4f3ef] px-5 py-20 text-[#082e45] sm:px-8 lg:py-28"}>
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.7fr_1.3fr] lg:items-center">
        <div>
          <p className={isWhatIs ? "text-xs font-bold uppercase tracking-[.25em] text-[#ff91a9]" : "text-xs font-bold uppercase tracking-[.25em] text-[#d91e50]"}>{isWhatIs ? "Das Format" : "Der Grund"}</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{title}</h2>
          <p className={isWhatIs ? "mt-5 max-w-md leading-7 text-white/70" : "mt-5 max-w-md leading-7 text-[#53636a]"}>{description}</p>
          <p className={isWhatIs ? "mt-6 text-xs leading-5 text-white/50" : "mt-6 text-xs leading-5 text-[#6c797d]"}>Video: Wings for Life · <a className="underline underline-offset-4 hover:no-underline" href={isWhatIs ? "https://www.wingsforlifeworldrun.com/de/race-format" : "https://www.wingsforlifeworldrun.com/de/mission"} target="_blank" rel="noopener noreferrer">Originalquelle ansehen</a></p>
        </div>
        <div className="overflow-hidden bg-black shadow-2xl">
          <div className="aspect-video">
            <video ref={videoRef} controls playsInline preload="metadata" className="h-full w-full" aria-label={title}>
              <source src={video} type="video/mp4" />
              Dein Browser unterstützt das Video-Tag nicht.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
