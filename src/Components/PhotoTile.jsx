import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { RouteLink } from "../hooks/useRoute";
import { shots } from "../photos";

const covers = shots.filter((s) => s.cover);

// Small tile in the About section that opens the photo page.
export const PhotoTile = () => (
  <RouteLink to="/photos" className="tile photo-tile" data-aos="fade-up">
    <div>
      <h3>
        Off the clock, I'm behind a <span className="hl">camera.</span>
      </h3>
      <span className="photo-tile__more">
        See my photos <FiArrowRight />
      </span>
    </div>
    <div className="photo-tile__stack" aria-hidden="true">
      {covers.map((s) => (
        <img key={s.cover} src={s.cover} alt="" loading="lazy" />
      ))}
    </div>
  </RouteLink>
);
