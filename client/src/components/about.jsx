// About.jsx - bio, skills and a work timeline.
export default function About({ profile, skills, experience }) {
  return (
    <section id="about" className="section">
      <h2>About me</h2>
      <p className="lead">{profile.bio}</p>

      <h3>Skills</h3>
      <div className="skills">
        {skills.map((group) => (
          <div key={group.group}>
            <h4>{group.group}</h4>
            <ul className="chips">
              {group.items.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <h3>Experience</h3>
      {/* This really IS a sequence over time, so an ordered list fits */}
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.title}>
            <span className="timeline-year">{job.year}</span>
            <strong>{job.title}</strong>, {job.place}
            <p>{job.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

