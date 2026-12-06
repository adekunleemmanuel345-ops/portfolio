// Hero.jsx - the first thing visitors see. Contains a typing animation.
import { useEffect, useState } from "react";

// A small reusable component that types out each word, deletes it, and moves on.
/*function Typewriter({ words }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
*/
function RoleSlider({ words }) {
  const [index, setIndex] = useState(0); // which role is showing

  useEffect(() => {
    // setInterval runs this function every 2000ms (2 seconds)
    const timer = setInterval(() => {
      // % wraps back to 0 after the last role
      setIndex((i) => (i + 1) % words.length);
    }, 2000);
    return () => clearInterval(timer); // cleanup: stop the timer when unmounted
  }, [words.length]);

  return (
    <span className="role-pill">
      {/* key={index} makes React treat each role as a NEW element,
          so the CSS slide-up animation plays every time it changes */}
      <span className="role-text" key={index}>{words[index]}</span>
    </span>
  );
}

  useEffect(() => {
    const word = words[wordIndex];
    // Decide how long to wait: pause at a finished word, otherwise type/delete quickly
    const delay = !deleting && text === word ? 1400 : deleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);          // finished typing -> start deleting
      else if (deleting && text === "") {                          // finished deleting -> next word
        setDeleting(false);
        setWordIndex((wordIndex + 1) % words.length);
      } else {
        // add or remove one letter
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer); // cleanup: cancel the timer if the component updates
  }, [text, deleting, wordIndex, words]);

  


export default function Hero({ profile }) {
  return (
    <section id="top" className="hero">
      <img className="hero-avatar" src={profile.avatar} alt={`Portrait of ${profile.name}`} />
      <h1 className="hero-title">
        Hi, I'm {profile.name}.
        <br />
        A <RoleSlider words={profile.roles} />
        <span className="caret" aria-hidden="true" />
      </h1>
      <p className="hero-text">{profile.tagline}</p>
      <div className="hero-actions">
        <a className="btn btn-primary" href="#projects">See my work</a>
        <a className="btn" href="#contact">Get in touch</a>
      </div>
    </section>
  );
}

