import imag from "../../public/Profile.jpg";
import "./About.css";
function About() {
  return (
    <section id="about" className="section">
      <h1 style={{ padding: "10px" }}>About Me</h1>

      <div className="about-content">
        <div className="profile-pic-wrapper">
          <img src={imag} alt="My profile picture" className="profile-pic" />
        </div>

        <div className="about-text">
          <p>
            selam selam! I am a software engineering student. I like building
            websites with React and I am learning new things every day. I have a
            big dream of becoming a full stack developer and I am working hard
            to achieve it.
          </p>
          <p>
            This website is my personal portfolio for our web course assignment.
          </p>
        </div>
      </div>

      <dl className="favourites" id="education">
        <dt>
          <h1>Educational Current status</h1>
        </dt>
        <dd>
          I am currently a 3rd year Software Engineering student at Bahirdar
          University. I will graduate in 2029 (GC).
        </dd>
      </dl>

      <h1>Favourite Things</h1>
      <dl className="favourites">
        <dt>Favourite book</dt>
        <dd>
          Atomic Habits{" "}
          <a href="#" style={{ color: "blue" }}>
            Get Atomic Habits
          </a>
        </dd>

        <dt>Favourite hobby</dt>
        <dd>Discovering new things</dd>

        <dt>Favourite tech tools</dt>
        <dd>GitHub</dd>
        <dd>Git</dd>
        <dd>nodejs</dd>
      </dl>
      <h1>My day to Day Actions</h1>
      <dl className="favourites">
        <dd>
          Always trying to achieve one new thing. this acheievement maybe
          knowing new thing or succeding one project or solving some problem in
          this days.
        </dd>
      </dl>
    </section>
  );
}

export default About;
