import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import ExperienceSection from "./components/experiences";
import MainSection from "./components/MainSection";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import GlowCursor from "./components/GlowCursor";
import FadeUp from "./components/FadeUp";
import { useEffect } from "react";
import Try from "./Try";

function App() {
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const target =
      window.location.hash &&
      document.getElementById(window.location.hash.slice(1));

    if (target) {
      target.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <>
      <div>
        <GlowCursor />
        <Navbar />
        <FadeUp>
          <MainSection />
        </FadeUp>
        <FadeUp>
          <Projects />
        </FadeUp>
        <FadeUp>
          <ExperienceSection />
        </FadeUp>
        <FadeUp>
          <Skills />
        </FadeUp>
        <FadeUp>
          <Certificates />
        </FadeUp>
        <FadeUp>
          <Contact />
        </FadeUp>
        {/* <Try /> */}
      </div>
    </>
  );
}

export default App;
