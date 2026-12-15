// function Footer() {
//   return (
//     <footer className="footer">
//       <p>© 2026 Habtamu Fekadu. Made for a web course assignment.</p>
//     </footer>
//   );
// }

// export default Footer;
import "./Footer.css";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-about">
          <h3>Habtamu Fekadu</h3>
          <p>
            Learning, building, experimenting, and finding solutions to
            real-world problems.
          </p>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <h4>Find Me</h4>
          <a
            href="https://github.com/habtufekadu"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Habtamu Fekadu. Built while learning and growing.</p>
      </div>
    </footer>
  );
}

export default Footer;
