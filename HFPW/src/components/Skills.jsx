import "./Skills.css";

function Skills() {
  const skillGroups = [
    {
      title: "Web Development",
      description: "Technologies I'm using to build websites and applications.",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "Tools I Use",
      description: "Tools that help me write, manage, and organize code.",
      skills: ["VS Code", "Git", "GitHub"],
    },
    {
      title: "Backend & Databases",
      description: "Exploring how applications work behind the scenes.",
      skills: ["Node.js", "Express.js", "MySQL", "PHP"],
    },
    {
      title: "Currently Exploring",
      description: "Things I'm interested in understanding more deeply.",
      skills: ["APIs", "C++", "Backend Development", "Database Design"],
    },
  ];

  return (
    <section id="skills" className="section">
      <h1 className="section-title">My Skills & Interests</h1>

      <div className="skills-intro">
        <p>
          I'm still developing my technical abilities and building my foundation
          in software engineering. I enjoy experimenting with different
          technologies, designing websites, and discovering how things work
          behind the scenes.
        </p>
      </div>

      <div className="skills-container">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={index}>
            <h2>{group.title}</h2>
            <p>{group.description}</p>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="learning-journey">
        <h2>My Learning Journey</h2>

        <p>
          I'm interested in understanding the fundamentals of software
          engineering rather than simply learning how to use technologies. I'm
          currently exploring backend development, databases, APIs, and
          programming concepts that help me understand how complete applications
          work.
        </p>

        <p>
          I also use AI tools as learning and development assistants. My goal is
          to strengthen my fundamentals, experiment with ideas, and turn
          technology into useful solutions for real-world problems.
        </p>
      </div>
    </section>
  );
}

export default Skills;
