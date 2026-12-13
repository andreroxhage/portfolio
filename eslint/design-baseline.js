// Files that broke the design rules on 2026-12-13. Here the rules only warn.
// Sprint 06 left what has no exact token (see docs/decisions). Never add a file to it.
const designBaseline = [
  // inline boxShadow: glow insets + black 0.04/0.04/0.02 layers; no token has these alphas
  // (shadow-soft-edge is 0.06/0.06/0.04 and flips in dark), so a swap would change pixels
  'src/app/components/projectHoverEffect/ProjectCardDesktop.tsx',
];

module.exports = designBaseline;
