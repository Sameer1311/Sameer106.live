import Hero from "./hero/page";
import Socials from "./Socials/page";
import About from "./About/page";
import Stack from "./Stack/page";
import Project from "./Projects/page";
import Contact from "./Contact/page";
import Experience from "./Expreince/page";
import CodingStats from "@/components/CodingStats";
import Reveal from "@/components/Reveal";

// Re-fetch live LeetCode/GitHub stats once a day.
export const revalidate = 86400;

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Socials />
      <Reveal><Experience /></Reveal>
      <Reveal><Project /></Reveal>
      <Reveal><CodingStats /></Reveal>
      <Reveal><About /></Reveal>
      <Reveal><Contact /></Reveal>
      <Reveal><Stack /></Reveal>
    </div>
  );
}
