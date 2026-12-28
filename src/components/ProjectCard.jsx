import Button from "./Button";
export default function ProjectCard({
  title,
  image,
  description,
  tags,
  code,
  demo,
}) {
  return (
    <article className="card">
      <img src={image} alt={title + " screenshot"} />
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="actions">
          <Button href={code}>
            <svg aria-hidden="true">
              <use href="/skills.svg#github" />
            </svg>
            Code
          </Button>
          <Button href={demo}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M10 7.5 17 12l-7 4.5Z" />
            </svg>
            Live Demo
          </Button>
        </div>
      </div>
    </article>
  );
}
