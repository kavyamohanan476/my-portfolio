import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <section id="experience" className="info row">
          <Experience />
          <Education />
        </section>
        <section id="cert">
          <h2>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
              strokeLinecap="round"
              fill="none"
            >
              <path d="M1 8L12 3 23 8 12 13Z M5 10V17Q12 21 19 17V10 M23 8V16" />
            </svg>{" "}
            Certifications & Courses
          </h2>
          <div className="card">
            <b>Meta Full Stack Developer Professional Certificate</b>
            <span>10 courses completed · 2025</span>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
