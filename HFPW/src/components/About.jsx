function About() {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>

      <div className="about-content">
        <div className="profile-pic-wrapper">
          <img
            src="/profile.jpg"
            alt="My profile picture"
            className="profile-pic"
          />
        </div>

        <div className="about-text">
          <p>
            Hello! I am a web development student. I like building websites with
            React and I am learning new things every day.
          </p>
          <p>
            This website is my personal portfolio for our web course assignment.
          </p>
        </div>
      </div>

      <h3>Education</h3>
      <p>
        I am currently a 3rd year Software Engineering student at Bahirdar
        University. I will graduate in 2029 (GC).
      </p>

      <h3>Favourite Things</h3>
      <ul>
        <li>Favourite book: Atomic Habits</li>
        <li>Favourite hobby: discovering new things</li>
        <li>Favourite tech tools: GitHub and Git</li>
      </ul>
    </section>
  );
}

export default About;
