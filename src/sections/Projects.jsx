import ProjectCard from "../components/ProjectCard";
const projects = [
  {
    title: "Job Trail Simulator",
    image: "/projects/job-trail-simulator.png",
    description:
      "I worked on the frontend of this team project where beginners practise developer tasks and get AI feedback.",
    tags: ["React", "Tailwind CSS", "FastAPI", "SQLite", "Gemini API"],
    code: "https://github.com/kavyamohanan476/Job-trail-simulator",
    demo: "https://job-trail-simulator-pi.vercel.app/",
  },
  {
    title: "Product Store",
    image: "/projects/product-store.png",
    description:
      "Browse products fetched from a REST API and add items to a shopping cart.",
    tags: ["React", "JavaScript", "REST API"],
    code: "https://github.com/kavyamohanan476/Product-app",
    demo: "https://product-app-ten-sigma.vercel.app/",
  },
  {
    title: "User Directory",
    image: "/projects/user-directory.png",
    description:
      "Browse user records fetched from a REST API and search or filter profiles in real time.",
    tags: ["React", "JavaScript", "REST API"],
    code: "https://github.com/kavyamohanan476/User-directory",
    demo: "https://user-directory-hazel.vercel.app/",
  },
];
export default function Projects() {
  return (
    <section id="projects">
      <div className="heading">
        <h2>Featured Projects</h2>
        <a href="https://github.com/kavyamohanan476?tab=repositories">
          GitHub ↗
        </a>
      </div>
      <div className="row projects">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
