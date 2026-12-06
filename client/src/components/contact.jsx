// Contact.jsx - a "controlled" form: React state always holds the input values.
import { useState } from "react";

export default function Contact({ profile }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" }); // type: sending | ok | error

  // One handler for all inputs: uses the input's "name" attribute as the key.
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the browser from reloading the page
    setStatus({ type: "sending", text: "Sending..." });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error); // show the server's message
      setStatus({ type: "ok", text: "Thanks! Your message was sent." });
      setForm({ name: "", email: "", message: "" }); // clear the form
    } catch (err) {
      setStatus({ type: "error", text: err.message || "Something went wrong. Try again." });
    }
  };

  return (
    <section id="contact" className="section">
      <h2>Contact</h2>
      <p className="lead">
        Have a project or a question? Write to me at{" "}
        <a href={`mailto:${profile.email}`}>{profile.email}</a> or use the form.
      </p>
      <form className="form" onSubmit={handleSubmit}>
        <label>Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>Message
          <textarea name="message" rows="5" value={form.message} onChange={handleChange} required />
        </label>
        <button className="btn btn-primary" disabled={status.type === "sending"}>Send message</button>
        {/* role="status" makes screen readers announce the result */}
        <p className={`form-status ${status.type}`} role="status">{status.text}</p>
      </form>
      <p className="socials">
        {profile.socials.map((s) => (
          <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
        ))}
      </p>
    </section>
  );
}

