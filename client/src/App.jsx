// App.jsx - the "parent" component. It fetches data from the Node backend
// once, then passes pieces of it down to child components as "props".
import { useEffect, useState } from "react";
import Navbar from "./components/navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/about.jsx";
import Projects from "./components/projects.jsx";
import Contact from "./components/contact.jsx";

export default function App() {
  // useState stores data that can change; React re-renders when it changes.
  const [data, setData] = useState(null);   // profile, skills, experience
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");

  // useEffect with [] runs ONCE, after the first render. Perfect for fetching.
  useEffect(() => {
    Promise.all([
      fetch("/api/profile").then((r) => r.json()),
      fetch("/api/projects").then((r) => r.json()),
    ])
      .then(([profileData, projectData]) => {
        setData(profileData);
        setProjects(projectData);
      })
      .catch(() => setError("Could not reach the server. Is it running on port 5000?"));
  }, []);

  if (error) return <p className="status">{error}</p>;
  if (!data) return <p className="status">Loading...</p>;

  const { profile, skills, experience } = data;

  return (
    <>
      <Navbar name={profile.name} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} skills={skills} experience={experience} />
        <Projects projects={projects} />
        <Contact profile={profile} />
      </main>
      <footer className="footer">
        <p>Built with React and Node by {profile.name}.</p>
      </footer>
    </>
  );
}
