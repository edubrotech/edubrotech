import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { SpeakingGrid } from "@/components/sections/SpeakingGrid";
import { VideoTheater } from "@/components/sections/VideoTheater";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 sm:gap-20">
      <Hero />
      <Services />
      <Experience />
      <VideoTheater />
      <SpeakingGrid />
    </div>
  );
}
