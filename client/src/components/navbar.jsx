// Navbar.jsx - sticky top bar. Links jump to sections using their id (#about).
export default function Navbar({ name }) {
  const links = ["about", "projects", "contact"];
  return (
    <header className="nav">
      <a href="#top" className="nav-logo">{name}</a>
      <nav aria-label="Main">
        {/* .map() turns an array into a list of elements. "key" helps React track them. */}
        {links.map((l) => (
          <a key={l} href={`#${l}`}>{l}</a>
        ))}
      </nav>
    </header>
  );
}

