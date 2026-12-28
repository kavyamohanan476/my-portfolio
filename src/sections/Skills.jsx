function Skills() {
  const skillCategories = [
    function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["JavaScript", "Python", "SQL"]
    },
    {
      title: "Frontend",
      skills: [
        "HTML5",
        "CSS3",
        "React.js",
        "Next.js",
        "Tailwind CSS"
      ]
    },
    {
      title: "Backend & APIs",
      skills: [
        "Node.js",
        "Express.js",
        "Django",
        "REST APIs"
      ]
    },
    {
      title: "Database",
      skills: [
        "SQLite",
        "MongoDB",
        "PostgreSQL"
      ]
    },
    {
      title: "Testing & Debugging",
      skills: [
        "Postman",
        "Vitest"
      ]
    },
    {
      title: "Tools & Deployment",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Vercel",
        "Render"
      ]
    },
    {
      title: "AI Integration & Tools",
      skills: [
        "Gemini API",
        "GitHub Copilot",
        "Codex"
      ]
    }
  ];
}
  ];


  return (
    <section id="skills" className="skills">
      <div className="section-heading">
        <p>WHAT I WORK WITH</p>
        <h2>Skills</h2>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div className="skill-card" key={category.title}>
            <h3>{category.title}</h3>

            <div className="skill-list">
              {category.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;