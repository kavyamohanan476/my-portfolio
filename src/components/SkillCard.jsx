export default function SkillCard({ name, color, icon }) {
  return (
    <div className="tile">
      <span style={{ color }}>
        <svg aria-hidden="true">
          <use href={"/skills.svg#" + icon} />
        </svg>
      </span>
      {name}
    </div>
  );
}
