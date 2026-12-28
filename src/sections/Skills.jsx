import SkillCard from "../components/SkillCard";
const groups = [
  {
    title: "Frontend",
    items: [
      { name: "HTML5", color: "#ff7046", icon: "html5" },
      { name: "CSS3", color: "#579fff", icon: "css3" },
      { name: "JavaScript", color: "#ffde36", icon: "javascript" },
      { name: "React.js", color: "#5cdaff", icon: "react-js" },
      { name: "Next.js", color: "#ffffff", icon: "next-js" },
      { name: "Tailwind CSS", color: "#40dafa", icon: "tailwind-css" },
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      { name: "Node.js", color: "#7ddb73", icon: "node-js" },
      { name: "Express.js", color: "#ffffff", icon: "express-js" },
      { name: "Python", color: "#65aff6", icon: "python" },
      { name: "Django", color: "#59dfaa", icon: "django" },
      { name: "REST APIs", color: "#c8aaff", icon: "rest-apis" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "SQL", color: "#c197ff", icon: "sql" },
      { name: "SQLite", color: "#64c2ff", icon: "sqlite" },
      { name: "MongoDB", color: "#58d577", icon: "mongodb" },
      { name: "PostgreSQL", color: "#80bfff", icon: "postgresql" },
    ],
  },
  {
    title: "Testing & Debugging",
    items: [
      { name: "Postman", color: "#ff7952", icon: "postman" },
      { name: "Thunder Client", color: "#ad92ff", icon: "thunder-client" },
      { name: "Vitest", color: "#b3ec53", icon: "vitest" },
    ],
  },
  {
    title: "AI Tools & Integration",
    items: [
      { name: "Gemini API", color: "#8bb1ff", icon: "gemini-api" },
      { name: "GitHub Copilot", color: "#ffffff", icon: "github-copilot" },
      { name: "Codex", color: "#84e2ca", icon: "codex" },
    ],
  },
  {
    title: "Tools & Deployment",
    items: [
      { name: "Git", color: "#ff704e", icon: "git" },
      { name: "GitHub", color: "#ffffff", icon: "github" },
      { name: "VS Code", color: "#41aeff", icon: "vs-code" },
      { name: "Vercel", color: "#ffffff", icon: "vercel" },
      { name: "Render", color: "#e9e2fc", icon: "render" },
    ],
  },
];
export default function Skills() {
  return (
    <section id="skills">
      <h2>Technical Skills</h2>
      <div className="categories">
        {groups.map(({ title, items }) => (
          <div className="card category" key={title}>
            <h3>{title}</h3>
            <div className="stack">
              {items.map((item) => (
                <SkillCard key={item.name} {...item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
