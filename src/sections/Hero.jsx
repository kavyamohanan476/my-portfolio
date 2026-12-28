import Button from "../components/Button";
export default function Hero() {
  return (
    <header>
      <div>
        <span className="pill">&lt;/&gt; &nbsp; Software Developer</span>
        <h1>
          Hi, I&rsquo;m <span>Kavya M</span>
        </h1>
        <p>
          I&rsquo;m a BCA graduate building responsive web applications with
          React, Next.js and JavaScript.
        </p>
        <div className="actions">
          <Button className="primary" href="#projects">
            View Projects &nbsp; →
          </Button>
          <Button download="KAVYA-M-Resume.pdf" href="/KAVYA-M-Resume.pdf">
            ↓ &nbsp; Download Resume
          </Button>
        </div>
        <div className="stats">
          <div>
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
            </svg>
            <div>
              <b>BCA Graduate</b>CGPA 7.1
            </div>
          </div>
          <div>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
              strokeLinecap="round"
              fill="none"
            >
              <path d="M6 7L1 12 6 17 M18 7L23 12 18 17 M15 3L9 21" />
            </svg>
            <div>
              <b>3 Featured</b>Projects
            </div>
          </div>
          <div>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
              strokeLinecap="round"
              fill="none"
            >
              <path d="M4 4H20V17H4Z M1 20H23" />
            </svg>
            <div>
              <b>React & Next.js</b>Frontend
            </div>
          </div>
        </div>
      </div>
      <div className="photo">
        <svg aria-hidden="true">
          <defs>
            <clipPath id="silhouette" clipPathUnits="objectBoundingBox">
              <path
                transform="scale(.00092081 .00069061)"
                d="M0 1019 L26 965 Q41 877 84 885 L244 849 370 625 358 578 Q336 574 325 505 Q290 435 322 421 C279 293 383 103 548 100 C700 104 778 247 774 421 Q799 458 773 493 Q770 569 724 601 L694 665 745 804 802 848 1029 915 Q1060 903 1086 1033 L1086 1350 785 1448 0 1448Z"
              />
            </clipPath>
          </defs>
        </svg>
        <img src="/kavya.png" alt="Kavya M" />
      </div>
    </header>
  );
}
