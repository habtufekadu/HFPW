// import imag from "../../public/Profile.jpg";
// import "./About.css";
// function About() {
//   return (
//     <section id="about" className="section">
//       <h1 style={{ padding: "10px" }}>About Me</h1>

//       <div className="about-content">
//         <div className="profile-pic-wrapper">
//           <img src={imag} alt="My profile picture" className="profile-pic" />
//         </div>

//         <div className="about-text">
//           <p>
//             I'm Habtamu, a third-year Software Engineering student at Bahir Dar
//             University, currently exploring the world of web development. I'm a
//             curious and analytical thinker who enjoys understanding how things
//             work and finding ways to make them better. I believe that many
//             things we consider impossible become achievable when approached with
//             the right systems, knowledge, and persistence. My greatest interest
//             lies in solving real-world problems and turning meaningful ideas
//             into practical solutions. I'm not just interested in writing code;
//             I'm interested in building things that make a difference.
//           </p>
//           <p>
//             This website is my personal portfolio for our web course assignment.
//           </p>
//         </div>
//       </div>

//       <dl className="favourites" id="education">
//         <dt>
//           <h1>Educational Current status</h1>
//         </dt>
//         <dd>
//           I am currently a 3rd year Software Engineering student at Bahirdar
//           University. I will graduate in 2029 (GC).
//         </dd>
//       </dl>

//       <h1>Favourite Things</h1>
//       <dl className="favourites">
//         <dt>Favourite book</dt>
//         <dd>
//           Atomic Habits{" "}
//           <a href="#" style={{ color: "blue" }}>
//             Get Atomic Habits
//           </a>
//         </dd>

//         <dt>Favourite hobby</dt>
//         <dd>Discovering new things</dd>

//         <dt>Favourite tech tools</dt>
//         <dd>GitHub</dd>
//         <dd>Git</dd>
//         <dd>nodejs</dd>
//       </dl>
//       <h1>My day to Day Actions</h1>
//       <dl className="favourites">
//         <dd>
//           Always trying to achieve one new thing. this acheievement maybe
//           knowing new thing or succeding one project or solving some problem in
//           this days.
//         </dd>
//       </dl>
//     </section>
//   );
// }

// export default About;

import "./About.css";

function About() {
  return (
    <section id="about" className="section">
      <h1 className="section-title">About Me</h1>

      <div className="about-content">
        <div>
          <img
            src="/Profile.jpg"
            alt="Habtamu's profile"
            className="profile-pic"
          />
        </div>

        <div className="about-text">
          <p>
            I'm Habtamu, a third-year Software Engineering student at Bahir Dar
            University, currently exploring the world of web development.
          </p>

          <p>
            I'm a curious and analytical thinker who enjoys understanding how
            things work and finding ways to make them better. I believe that
            many things we consider impossible become achievable when approached
            with the right systems, knowledge, and persistence.
          </p>

          <p>
            My greatest interest lies in solving real-world problems and turning
            meaningful ideas into practical solutions. I'm not just interested
            in writing code; I'm interested in building things that make a
            difference.
          </p>

          <p>
            This website is my personal portfolio, created for our web
            development course assignment.
          </p>
        </div>
      </div>

      <section className="info-section" id="education">
        <h2>Educational Status</h2>
        <p>
          I'm currently a third-year Software Engineering student at Bahir Dar
          University. I expect to graduate in 2029.
        </p>
      </section>

      <section className="info-section">
        <h2>Favourite Things</h2>

        <dl className="favourites">
          <dt>Favourite Book</dt>
          <dd>
            Atomic Habits{" "}
            <a
              href="https://www.dirzon.com/Doc/Details/Eh5yu:Atomic%2520Habits%2520-%2520James%2520Clear%2520(1).pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "blue" }}
            >
              click here to download it
            </a>
          </dd>

          <dt>Favourite Hobby</dt>
          <dd>Discovering new things</dd>

          <dt>Favourite Tech Tools</dt>
          <dd>
            <ul>
              <li>GitHub</li>
              <li>Git</li>
              <li>Node.js</li>
            </ul>
          </dd>
        </dl>
      </section>

      <section className="info-section">
        <h2>My Daily Activities</h2>
        <p>
          I believe that every day should bring an opportunity to grow. I try to
          make consistent progress, whether it's learning a new concept,
          exploring an unfamiliar idea, improving my technical skills, working
          on a project, or finding a solution to a problem. For me, progress
          isn't always about achieving something big; sometimes, understanding
          one small thing better is an achievement in itself. What matters most
          is moving forward, learning from experience, and becoming better than
          I was yesterday.
        </p>
      </section>
    </section>
  );
}

export default About;
