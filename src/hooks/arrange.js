// Sizes pictures so they fill the page in rows, in order and without cropping.
// Every picture in a row has the same height; the split keeps those heights
// close to a comfortable size for the page width. Wide films get their own row.
// Returns the gap plus each picture's width and the empty space to its right.
export const arrange = (items, width) => {
  const phone = width < 560;
  const gap = phone ? 12 : 16;
  const target = (first) => (phone ? 260 : width < 860 ? 300 : first ? 440 : 350);
  const best = [{ cost: 0, sizes: [] }];

  for (let end = 1; end <= items.length; end++) {
    for (let start = end - 1; start >= 0 && start >= end - 5; start--) {
      const row = items.slice(start, end);
      if (row.length > 1 && row.some((s) => s.film && s.ratio > 1.4)) break;
      const ratios = row.reduce((sum, s) => sum + s.ratio, 0);
      const space = width - gap * (row.length - 1);
      const goal = target(start === 0);
      const cost = best[start].cost + Math.log(space / ratios / goal) ** 2;
      if (best[end] && cost >= best[end].cost) continue;
      // A lone tall picture would fill several screens, so cap its height.
      const height = phone ? space / ratios : Math.min(space / ratios, goal * 2);
      const sizes = row.map((s, i) => ({
        // Rounded down a hair so a full row never wraps.
        width: Math.floor(s.ratio * height * 100 - 1) / 100,
        marginRight: i === row.length - 1 ? Math.max(0, Math.floor(space - ratios * height)) : 0,
      }));
      best[end] = { cost, sizes: [...best[start].sizes, ...sizes] };
    }
  }
  return { gap, sizes: best[items.length].sizes };
};
