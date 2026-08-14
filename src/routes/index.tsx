import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ensureGsap } from "@/lib/anim";
import { Atmosphere } from "@/components/aniv/Atmosphere";
import { Loader } from "@/components/aniv/Loader";
import { Nav, MusicControl } from "@/components/aniv/Nav";
import { Hero } from "@/components/aniv/Hero";
import { Portal } from "@/components/aniv/Portal";
import { HowItStarted } from "@/components/aniv/HowItStarted";
import { HorizontalMemories } from "@/components/aniv/HorizontalMemories";
import { MemoryUniverse } from "@/components/aniv/MemoryUniverse";
import { HardDays } from "@/components/aniv/HardDays";
import { NightChapter } from "@/components/aniv/NightChapter";
import { PhotoCinema } from "@/components/aniv/PhotoCinema";
import { LittleThings } from "@/components/aniv/LittleThings";
import { Timeline } from "@/components/aniv/Timeline";
import { InfinitySection } from "@/components/aniv/InfinitySection";
import { RoseTransition } from "@/components/aniv/RoseTransition";
import { Favorites } from "@/components/aniv/Favorites";
import { VideoMemories } from "@/components/aniv/VideoMemories";
import { Climax } from "@/components/aniv/Climax";
import { Letter } from "@/components/aniv/Letter";
import { NextChapter } from "@/components/aniv/NextChapter";
import { Finale } from "@/components/aniv/Finale";

const title = "Aryan × Yashasvi — One Year";
const description =
  "365 days. Countless memories. One story. A private cinematic anniversary experience for Yashasvi, 15.08.2025 → 15.08.2026.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Anniversary,
});

function Anniversary() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    ensureGsap();
    document.documentElement.classList.add("dark");
    if (!entered) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      window.scrollTo(0, 0);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  return (
    <main className="relative">
      <Atmosphere />
      {!entered && <Loader onEnter={() => setEntered(true)} />}

      {entered && (
        <>
          <Nav />
          <MusicControl autoStart />
        </>
      )}

      <div className="relative z-10">
        <Hero started={entered} />
        <Portal />
        <HowItStarted />
        <HorizontalMemories />
        <MemoryUniverse />
        <HardDays />
        <NightChapter />
        <PhotoCinema />
        <LittleThings />
        <Timeline />
        <InfinitySection />
        <RoseTransition />
        <Favorites />
        <VideoMemories />
        <Climax />
        <Letter />
        <NextChapter />
        <Finale />
      </div>
    </main>
  );
}
