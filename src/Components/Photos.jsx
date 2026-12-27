import React from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Lightbox } from "./Lightbox";
import { ThemeToggle } from "./Navbar";
import { RouteLink } from "../hooks/useRoute";
import { arrange } from "../hooks/arrange";
import { camera, shots } from "../photos";

const all = shots.map((s, id) => ({ ...s, id }));
const photos = all.filter((s) => !s.film);
const films = all.filter((s) => s.film);
const filters = { All: all, Photos: photos, Films: films };

// Player address for a YouTube or Vimeo link, or null for any other site.
const embedUrl = (link) => {
  const yt = link.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`;
  const vimeo = link.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1${vimeo[2] ? `&h=${vimeo[2]}` : ""}`;
  return null;
};

const usePageWidth = () => {
  const measure = () => Math.max(240, Math.min(1080, document.documentElement.clientWidth - 40));
  const [width, setWidth] = React.useState(measure);
  React.useEffect(() => {
    const onResize = () => setWidth(measure());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return width;
};

const Picture = ({ shot }) => <img src={shot.image} alt={shot.alt} loading={shot.id < 3 ? "eager" : "lazy"} />;

const Film = ({ shot }) => {
  const [playing, setPlaying] = React.useState(false);
  const src = embedUrl(shot.film);
  const label = `Play film: ${shot.alt}`;
  if (playing)
    return (
      <iframe
        className="shot__frame"
        src={src}
        title={shot.alt}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
      />
    );
  const inside = (
    <>
      <Picture shot={shot} />
      <span className="shot__play" aria-hidden="true" />
    </>
  );
  return src ? (
    <button type="button" className="shot__frame" onClick={() => setPlaying(true)} aria-label={label}>
      {inside}
    </button>
  ) : (
    <a className="shot__frame" href={shot.film} target="_blank" rel="noreferrer" aria-label={label}>
      {inside}
    </a>
  );
};

const Shot = ({ shot, size, onOpen }) => (
  <figure className={`shot ${shot.id === 0 ? "shot--first" : ""}`} style={{ ...size, "--ratio": shot.ratio }} data-aos="fade-up">
    {shot.film ? (
      <Film shot={shot} />
    ) : (
      <button type="button" className="shot__frame" onClick={() => onOpen(shot)} aria-label={`Open photo: ${shot.alt}`}>
        <Picture shot={shot} />
      </button>
    )}
    {(shot.place || shot.year) && (
      <figcaption>
        <span>{shot.place}</span>
        <span className="mono">{shot.year}</span>
      </figcaption>
    )}
  </figure>
);

export const Photos = () => {
  const [filter, setFilter] = React.useState("All");
  const [open, setOpen] = React.useState(null);
  const width = usePageWidth();
  const shown = filters[filter];
  const { gap, sizes } = arrange(shown, width);

  React.useEffect(() => {
    const before = document.title;
    document.title = "Behind the camera | Avishkar Gaikwad";
    return () => {
      document.title = before;
    };
  }, []);

  return (
    <>
      <header className="nav nav--scrolled">
        <div className="nav__bar">
          <RouteLink to="/" className="nav__brand" aria-label="Avishkar Gaikwad, main page">
            <span className="nav__mark">AG</span>
          </RouteLink>
          <div className="nav__actions">
            <ThemeToggle />
            <RouteLink to="/" className="btn btn--small btn--ghost">
              <FiArrowLeft /> Back to work
            </RouteLink>
          </div>
        </div>
      </header>

      <main className="photos" id="top">
        <div className="container">
          <div data-aos="fade-up">
            <span className="section__kicker">{camera.kicker}</span>
            <h1>
              Behind the <span className="hl">camera.</span>
            </h1>
            <p className="photos__intro">{camera.intro}</p>
            {photos.length > 0 && films.length > 0 && (
              <div className="segmented" role="group" aria-label="Show">
                {Object.keys(filters).map((f) => (
                  <button key={f} type="button" className={filter === f ? "is-active" : ""} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                    {f}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="photos__grid" style={{ gap }}>
            {shown.map((s, i) => (
              <Shot key={s.id} shot={s} size={sizes[i]} onOpen={(shot) => setOpen(photos.indexOf(shot))} />
            ))}
          </div>
        </div>
      </main>

      {open !== null && <Lightbox photos={photos} index={open} onMove={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
};
