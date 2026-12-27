import mountainSunset from "./assets/photos/mountain-sunset.webp";
import mountainSunsetFull from "./assets/photos/mountain-sunset-full.webp";
import lodge from "./assets/photos/lodge.webp";
import lodgeFull from "./assets/photos/lodge-full.webp";
import lodgeCover from "./assets/photos/lodge-cover.webp";
import mistyRidges from "./assets/photos/misty-ridges.webp";
import mistyRidgesFull from "./assets/photos/misty-ridges-full.webp";
import lion from "./assets/photos/lion.webp";
import lionFull from "./assets/photos/lion-full.webp";
import lionCover from "./assets/photos/lion-cover.webp";
import elephant from "./assets/photos/elephant.webp";
import elephantFull from "./assets/photos/elephant-full.webp";
import zebras from "./assets/photos/zebras.webp";
import zebrasFull from "./assets/photos/zebras-full.webp";
import cougar from "./assets/photos/cougar.webp";
import cougarFull from "./assets/photos/cougar-full.webp";
import chimpanzee from "./assets/photos/chimpanzee.webp";
import chimpanzeeFull from "./assets/photos/chimpanzee-full.webp";
import elkPair from "./assets/photos/elk-pair.webp";
import elkPairFull from "./assets/photos/elk-pair-full.webp";
import elkField from "./assets/photos/elk-field.webp";
import elkFieldFull from "./assets/photos/elk-field-full.webp";
import bridge from "./assets/photos/bridge.webp";
import bridgeFull from "./assets/photos/bridge-full.webp";
import tower from "./assets/photos/tower.webp";
import towerFull from "./assets/photos/tower-full.webp";
import boat from "./assets/photos/boat.webp";
import boatFull from "./assets/photos/boat-full.webp";
import heron from "./assets/photos/heron.webp";
import heronFull from "./assets/photos/heron-full.webp";
import heronCover from "./assets/photos/heron-cover.webp";
import moon from "./assets/photos/moon.webp";
import moonFull from "./assets/photos/moon-full.webp";

// Photos and films for the "Behind the camera" page (/photos), in display order.
//
// Photo: { image, full, alt, ratio, place, year, cover }
//   image  small version for the page, full  large version shown when opened
//   ratio  width divided by height, so nothing is cropped
//   place, year  optional caption
//   cover  small crop, for the three photos shown in the About section
// Film:  { film, image, alt, ratio, place, year }
//   film   YouTube or Vimeo link, image  still frame shown before it plays

export const camera = {
  kicker: "Off the clock",
  intro:
    "I like to take pictures, film, and work behind the camera. Here are some of my favorites from the last few years.",
};

export const shots = [
  {
    image: mountainSunset,
    full: mountainSunsetFull,
    alt: "Layers of blue mountains under an orange sunset",
    ratio: 2000 / 1333,
  },
  {
    image: lodge,
    full: lodgeFull,
    alt: "Lodge on a mountainside as golden light climbs the trees",
    ratio: 1125 / 2000,
    cover: lodgeCover,
  },
  {
    image: mistyRidges,
    full: mistyRidgesFull,
    alt: "Blue mountain ridges with a band of low cloud in the valley",
    ratio: 1125 / 2000,
  },
  {
    image: lion,
    full: lionFull,
    alt: "Lion resting on a rock and looking at the camera",
    ratio: 1333 / 2000,
    cover: lionCover,
  },
  {
    image: elephant,
    full: elephantFull,
    alt: "Elephant walking through grass at the edge of a forest",
    ratio: 1333 / 2000,
  },
  {
    image: zebras,
    full: zebrasFull,
    alt: "Two zebras standing side by side and facing opposite ways",
    ratio: 1125 / 2000,
  },
  {
    image: cougar,
    full: cougarFull,
    alt: "Cougar resting its head on a tree stump",
    ratio: 1333 / 2000,
  },
  {
    image: chimpanzee,
    full: chimpanzeeFull,
    alt: "Young chimpanzee sitting against a post and looking away",
    ratio: 2000 / 1429,
  },
  {
    image: elkPair,
    full: elkPairFull,
    alt: "Two elk standing close together in autumn light",
    ratio: 1125 / 2000,
  },
  {
    image: elkField,
    full: elkFieldFull,
    alt: "Elk grazing in a sunny field below a wooded hill",
    ratio: 1333 / 2000,
  },
  {
    image: bridge,
    full: bridgeFull,
    alt: "Bridge with tiled towers over the water at sunset",
    ratio: 1125 / 2000,
  },
  {
    image: tower,
    full: towerFull,
    alt: "Red and cream tower building with string lights at dusk",
    ratio: 1125 / 2000,
  },
  {
    image: boat,
    full: boatFull,
    alt: "Small boat on golden water at sunset",
    ratio: 941 / 1672,
  },
  {
    image: heron,
    full: heronFull,
    alt: "Heron standing in shallow waves at sunset",
    ratio: 941 / 1672,
    cover: heronCover,
  },
  {
    image: moon,
    full: moonFull,
    alt: "Half moon against a black sky",
    ratio: 685 / 1218,
  },
];
