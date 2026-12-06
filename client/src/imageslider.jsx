import { useState, useEffect, useRef, useCallback } from "react";
import './imageslider.css'
/**
 * TimedImageSlider
 *
 * Props:
 *  - images:    array of { src, alt?, caption? }
 *  - interval:  ms each slide stays visible (default 4000)
 *  - autoPlay:  start playing on mount (default true)
 *  - pauseOnHover: pause while the pointer is over the slider (default true)
 *  - loop:      wrap around after the last slide (default true)
 */
const defaultImages = [
  { src: "https://picsum.photos/id/1015/1200/700", alt: "River valley", caption: "River valley" },
  { src: "https://picsum.photos/id/1018/1200/700", alt: "Mountain meadow", caption: "Mountain meadow" },
  { src: "https://picsum.photos/id/1039/1200/700", alt: "Waterfall", caption: "Waterfall" },
  { src: "https://picsum.photos/id/1043/1200/700", alt: "Coastline", caption: "Coastline" },
];

export default function TimedImageSlider({
  images = defaultImages,
  interval = 4000,
  autoPlay = true,
  pauseOnHover = true,
  loop = true,
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const [hovered, setHovered] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress bar
  const touchStartX = useRef(null);

  const count = images.length;
  const running = playing && !(pauseOnHover && hovered) && count > 1;

  const goTo = useCallback(
    (next) => {
      if (next >= count) next = loop ? 0 : count - 1;
      if (next < 0) next = loop ? count - 1 : 0;
      setIndex(next);
      setCycle((c) => c + 1);
    },
    [count, loop]
  );

  // Timer: re-armed whenever the slide changes or play state changes
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => goTo(index + 1), interval);
    return () => clearTimeout(id);
  }, [running, index, interval, goTo, cycle]);

  // Pause when the tab is hidden
  useEffect(() => {
    const onVis = () => document.hidden && setHovered(true);
    const onShow = () => !document.hidden && setHovered(false);
    document.addEventListener("visibilitychange", onVis);
    document.addEventListener("visibilitychange", onShow);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      document.removeEventListener("visibilitychange", onShow);
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") goTo(index + 1);
    if (e.key === "ArrowLeft") goTo(index - 1);
    if (e.key === " ") {
      e.preventDefault();
      setPlaying((p) => !p);
    }
  };

  const onTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) goTo(index + (dx < 0 ? 1 : -1));
    touchStartX.current = null;
  };

  return (
    <section
      className="slider"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Image slider"
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <style>{css}</style>

      <div className="viewport" aria-live={running ? "off" : "polite"}>
        <div className="track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {images.map((img, i) => (
            <figure
              className="slide"
              key={img.src + i}
              aria-hidden={i !== index}
              aria-label={`${i + 1} of ${count}`}
            >
              <img src={img.src} alt={img.alt || ""} loading={i === 0 ? "eager" : "lazy"} draggable="false" />
              {img.caption && <figcaption>{img.caption}</figcaption>}
            </figure>
          ))}
        </div>

        <button className="arrow prev" onClick={() => goTo(index - 1)} aria-label="Previous slide">
          ‹
        </button>
        <button className="arrow next" onClick={() => goTo(index + 1)} aria-label="Next slide">
          ›
        </button>

        {/* Progress bar for the current slide's time */}
        <div className="progress" aria-hidden="true">
          <div
            key={`${index}-${cycle}`}
            className="bar"
            style={{
              animationDuration: `${interval}ms`,
              animationPlayState: running ? "running" : "paused",
            }}
          />
        </div>
      </div>

      <div className="controls">
        <button
          className="toggle"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
        >
          {playing ? "Pause" : "Play"}
        </button>

        <div className="dots" role="tablist" aria-label="Choose slide">
          {images.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}`}
              className={i === index ? "dot active" : "dot"}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}




