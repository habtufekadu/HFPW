import { useLayoutEffect, useEffect, useState } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

const sections = ["about", "skills", "projects", "contact"];

function getSectionFromHash() {
  const hash = window.location.hash.replace("#", "");
  return sections.includes(hash) ? hash : "about";
}

function App() {
  const [section, setSection] = useState(getSectionFromHash());

  // Listen for URL hash changes (when a nav link is clicked)
  useEffect(() => {
    function handleHashChange() {
      setSection(getSectionFromHash());
    }
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Jump to the top instantly when the section changes (no animation)
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [section]);

  return (
    <div className="app">
      <Header active={section} />
      <main className="main">
        {section === "about" && <About />}
        {section === "skills" && <Skills />}
        {section === "projects" && <Projects />}
        {section === "contact" && <Contact />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
