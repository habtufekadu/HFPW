import { useEffect, useState } from "react";

function Header({ active }) {
  const [hidden, setHidden] = useState(false);

  // Hide the header when scrolling down, show it when scrolling up
  useEffect(() => {
    let lastScrollY = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;

      // Always show the header when we are at the very top
      if (currentScrollY === 0) {
        setHidden(false);
        lastScrollY = 0;
        return;
      }

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${hidden ? "header-hidden" : ""}`}>
      <h1>Habtamu Fekadu</h1>
      <nav>
        <a href="#about" className={active === "about" ? "active" : ""}>
          About
        </a>
        <a href="#skills" className={active === "skills" ? "active" : ""}>
          Skills
        </a>
        <a href="#projects" className={active === "projects" ? "active" : ""}>
          Projects
        </a>
        <a href="#contact" className={active === "contact" ? "active" : ""}>
          Contact
        </a>
      </nav>
    </header>
  );
}

export default Header;
