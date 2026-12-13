// Files that broke the design rules on 2026-12-13. Here the rules only warn.
// Sprint 06 left what has no exact token (see docs/decisions). Never add a file to it.
const designBaseline = [
  // inline boxShadow: glow insets + black 0.04/0.04/0.02 layers; no token has these alphas
  // (shadow-soft-edge is 0.06/0.06/0.04 and flips in dark), so a swap would change pixels
  'src/app/components/projectHoverEffect/ProjectCardDesktop.tsx',
];

// Files that used a named Tailwind radius (rounded-md, rounded-xl) on 2026-12-13.
// Only the named-radius rule warns here; the other design rules stay errors.
// Emptied in sprint 11 (audit #18): every file now uses the section 5 scale.
const namedRadiusBaseline = [];

module.exports = designBaseline;
module.exports.namedRadiusBaseline = namedRadiusBaseline;
