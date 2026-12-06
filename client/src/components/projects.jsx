// Projects.jsx - project cards with a tag filter and scroll-in animation.
import { useEffect, useRef, useState } from "react";

// A single card. It watches itself with IntersectionObserver and adds the
// "visible" class when it scrolls into view - CSS does the actual animation.
function ProjectCard({ project }) {
  const ref = useRef(null); // a ref gives us direct access to the DOM element

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current.classList.add("visible");
          observer.disconnect(); // only animate once
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="card" ref={ref}>
      <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" />
      <div className="card-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="chips">
          {project.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="card-links">
          <a href={project.live} target="_blank" rel="noreferrer">Live demo</a>
          <a href={project.repo} target="_blank" rel="noreferrer">Source code</a>
        </div>
      </div>
    </article>
  );
}

export default function Projects({ projects }) {
  const [filter, setFilter] = useState("All");

  // Build a list of unique tags: ["All", "React", "Node", "API"]
  const tags = ["All", ...new Set(projects.flatMap((p) => p.tags))];
  // Only show projects that match the chosen tag
  const shown = filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="filters" role="group" aria-label="Filter projects by tag">
        {tags.map((t) => (
          <button
            key={t}
            className={t === filter ? "filter active" : "filter"}
            onClick={() => setFilter(t)}
            aria-pressed={t === filter}
          >
            {t}
          </button>
        ))}
      </div>
      {/* key={filter} remounts the grid so cards animate again after filtering */}
      <div className="grid" key={filter}>
        {shown.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>
    </section>
  );
}

