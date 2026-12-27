// Photos and films for the "Behind the camera" page (/photos), in display order.
//
// Photo: { image, full, alt, place, year, ratio }
//   image  small version for the page, full  large version shown when opened
//   ratio  width divided by height, so nothing is cropped
// Film:  { film, image, alt, place, year, ratio }
//   film   YouTube or Vimeo link, image  still frame shown before it plays
//
// An entry without an image shows an empty frame. These are placeholders until
// the real photos are added, so this page must not go live yet.

export const camera = {
  kicker: "Off the clock",
  intro:
    "I like to take pictures, film, and work behind the camera. Here are some of my favorites from the last few years.",
  teaser: "I like to take pictures and film.",
};

export const shots = [
  { ratio: 3 / 2 },
  { ratio: 2 / 3 },
  { ratio: 4 / 5 },
  { ratio: 3 / 2 },
  { ratio: 4 / 5 },
  { ratio: 16 / 9, film: "placeholder" },
  { ratio: 1 },
  { ratio: 3 / 2 },
];
