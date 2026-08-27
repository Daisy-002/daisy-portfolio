import Nav from "./components/Nav";
import PulseLine from "./components/PulseLine";
import ScrollRibbons from "./components/ScrollRibbons";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Story from "./sections/Story";
import Contact from "./sections/Contact";
import { useSectionSnap } from "./hooks/useSectionSnap";

export default function App() {
  useSectionSnap(["home", "about", "story", "projects", "contact"]);
  return (
    <div className="relative bg-ink min-h-screen">
      <ScrollRibbons />
      <PulseLine />
      <Nav />
      <main className="relative z-10" style={{ perspective: "1600px" }}>
        <Hero /><About /><Story /><Projects /><Contact />
      </main>
    </div>
  );
}
