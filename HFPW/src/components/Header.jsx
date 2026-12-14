function Header({ active }) {
  return (
    <header className="header">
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
