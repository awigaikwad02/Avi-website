import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { RouteLink } from "../hooks/useRoute";
import { camera, shots } from "../photos";

const covers = shots.filter((s) => s.cover);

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
          {covers.map((s) => (
            <span key={s.image}>
              <img src={s.image} alt="" loading="lazy" />
            </span>
          ))}
        </div>
      </RouteLink>
    </div>
  </section>
);
