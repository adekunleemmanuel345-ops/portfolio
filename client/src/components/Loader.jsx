// Loader.jsx - shown while we wait for the backend.
// role="status" lets screen readers announce "Loading".
export default function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading">
      <div className="loader-dots">
        <span /><span /><span />
      </div>
      <p>Loading portfolio...</p>
    </div>
  );
}
