import { useEffect, useState } from "react";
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

  // When the URL hash changes (nav link clicked), update the visible section
  useEffect(() => {
    function handleHashChange() {
      setSection(getSectionFromHash());
    }
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Go back to the top whenever a new section is shown
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [section]);

  return (
    <div className="app">
      <Header active={section} />
      <main>
        {section === "about" && <About />}
        {section === "skills" && <Skills />}
        {section === "projects" && <Projects />}
        {section === "contact" && <Contact className="contact" />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
