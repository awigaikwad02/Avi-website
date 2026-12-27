import React from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

// Full-screen photo viewer. Arrow keys, swipes and buttons move between photos.
export const Lightbox = ({ photos, index, onMove, onClose }) => {
  const dialog = React.useRef(null);
  const touchX = React.useRef(null);
  const photo = photos[index];
  const many = photos.length > 1;
  const move = (step) => many && onMove((index + step + photos.length) % photos.length);

  React.useEffect(() => {
    // A modal dialog keeps focus inside and gives it back when it closes.
    dialog.current.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  };
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
  };
  const close = () => dialog.current.close();

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => !e.target.closest("button, img, .lightbox__bar") && close()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <img key={index} src={photo.full || photo.image} alt={photo.alt || ""} />
      <div className="lightbox__bar">
        <span>{[photo.place, photo.year].filter(Boolean).join(", ")}</span>
        <span className="mono" aria-live="polite">
          {index + 1} / {photos.length}
        </span>
      </div>
      <button type="button" className="lightbox__btn lightbox__btn--close" onClick={close} aria-label="Close">
        <FiX />
      </button>
      {many && (
        <>
          <button type="button" className="lightbox__btn lightbox__btn--prev" onClick={() => move(-1)} aria-label="Previous photo">
            <FiChevronLeft />
          </button>
          <button type="button" className="lightbox__btn lightbox__btn--next" onClick={() => move(1)} aria-label="Next photo">
            <FiChevronRight />
          </button>
        </>
      )}
    </dialog>
  );
};
