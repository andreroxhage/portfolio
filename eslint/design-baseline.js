// Files that broke the design rules on 2026-12-13. Here the rules only warn.
// Sprint 06 fixes them and empties this list. Never add a file to it.
const designBaseline = [
  // viewport themeColor: browser metadata, written as literal oklch
  'src/app/layout.tsx',
  // inline boxShadow with oklch literals (shadow-soft-edge copy)
  'src/app/components/projectHoverEffect/ProjectCardDesktop.tsx',
];

module.exports = designBaseline;
