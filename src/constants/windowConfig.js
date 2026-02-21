/* ============================================================
   windowConfig.js  —  Default size & position for each window
   ============================================================ */

export const WIN_CFG = {
  about:    { w: 640, h: 580, x: 220, y: 52 },
  projects: { w: 760, h: 650, x: 180, y: 46 },
  skills:   { w: 660, h: 610, x: 200, y: 48 },
  terminal: { w: 680, h: 500, x: 190, y: 54 },
  contact:  { w: 640, h: 590, x: 210, y: 50 },
};

// Global z-index counter — object keeps it mutable across imports
const _z = { v: 200 };
export const bumpZ = () => ++_z.v;