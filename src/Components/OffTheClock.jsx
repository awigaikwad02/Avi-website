import React from "react";
import { FiArrowRight, FiCamera } from "react-icons/fi";
import { RouteLink } from "../hooks/useRoute";
import { camera, shots } from "../photos";

const covers = shots.filter((s) => !s.film).slice(0, 3);

// Small card near the end of the main page that opens the photo page.
export const OffTheClock = () => (
  <section className="offclock" id="off-the-clock">
    <div className="container">
      <RouteLink to="/photos" className="tile offclock__card" data-aos="fade-up">
        <div>
          <h2>
            When I'm not working, I'm behind a <span className="hl">camera.</span>
          </h2>
          <p>{camera.teaser}</p>
          <span className="offclock__more">
            See my photos <FiArrowRight />
          </span>
        </div>
        <div className="offclock__stack" aria-hidden="true">
          {covers.map((s, i) => (
            <span key={i}>
              {s.image ? <img src={s.image} alt="" loading="lazy" /> : <FiCamera />}
            </span>
          ))}
        </div>
      </RouteLink>
    </div>
  </section>
);
