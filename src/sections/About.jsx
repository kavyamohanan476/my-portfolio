export default function About() {
  return (
    <div id="about" className="row card">
      <div>
        <h2>About Me</h2>
        <p>
          I enjoy turning complex data into interfaces people can use, from
          searchable directories to shopping carts. I&rsquo;m currently building
          my backend and database skills.
        </p>
      </div>
      <div className="row">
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
          Frontend
          <br />
          Development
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
            <path d="M2 6L12 1 22 6 12 11Z M2 11L12 16 22 11 M2 16L12 21 22 16" />
          </svg>
          API
          <br />
          Integration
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
            <path d="M14 2L4 14H11L10 22 21 9H14Z" />
          </svg>
          Problem
          <br />
          Solving
        </div>
      </div>
    </div>
  );
}
