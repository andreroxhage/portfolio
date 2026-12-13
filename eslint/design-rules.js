// Design-system rules (DESIGN.md, .claude/rules/tokens.md) as no-restricted-syntax entries.
// Each pattern runs on string literals and template-literal parts, which is where class strings live.

const PALETTES =
  'slate|gray|zinc|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
// The radius scale in DESIGN.md section 5.
const RADII = '2|8|12|20|28|40|50|140';

const patterns = [
  {
    name: 'raw colour in brackets',
    // bg-[#ff0000], text-[oklch(0.5_0_0)]; var(--token) in brackets is fine.
    re: String.raw`-\[[^\]]*(#[0-9a-fA-F]{3,8}|(rgba?|hsla?|oklch|oklab|lab|lch|color-mix)\()`,
    message:
      'Raw colour in a bracket class. Use a colour token class (bg-primary, text-muted-foreground) from DESIGN.md section 3.',
  },
  {
    name: 'raw colour literal in a string',
    // '#1c1a17', 'oklch(0.5 0 0)'; oklch(var(--token)) is fine. Bracket forms are left to the rule above.
    re: String.raw`(^|[^[\w])(#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b|(rgba?|hsla?|oklch|oklab|lab|lch)\(\s*[-.\d])`,
    message:
      'Raw colour value in a string. Use a token: a class, or oklch(var(--token)) in a style. See DESIGN.md section 3.',
  },
  {
    name: 'Tailwind default palette class',
    // neutral-*, primary-* and chart-* are this theme's own scales and are allowed.
    re: String.raw`\b(bg|text|border(-[trblxyse])?|ring(-offset)?|fill|stroke|from|via|to|outline|decoration|divide|placeholder|caret|accent|shadow)-(${PALETTES})-\d{2,3}\b`,
    message:
      'Tailwind default palette class. Use a semantic token, or a neutral-* / primary-* step where none fits (DESIGN.md section 3).',
  },
  {
    name: 'bracket radius off the scale',
    re: String.raw`\brounded(-[a-z]{1,2})?-\[(?!(${RADII})px\])`,
    message:
      'Radius not on the scale. Use one of rounded-[2px|8px|12px|20px|28px|40px|50px|140px] with corner-squircle (DESIGN.md section 5).',
  },
];

const toSelectors = list =>
  list.flatMap(({ re, message }) => [
    { selector: `Literal[value=/${re}/]`, message },
    { selector: `TemplateElement[value.raw=/${re}/]`, message },
  ]);

// Kept apart so its baseline files stay strict on the rules above (eslint.config.mjs).
const namedRadiusRules = toSelectors([
  {
    name: 'named Tailwind radius',
    // rounded-md, rounded-t-xl; rounded-full and rounded-none are fine.
    re: String.raw`\brounded(-[a-z]{1,2})?-(xs|sm|md|lg|xl|2xl|3xl|4xl)\b`,
    message:
      'Named Tailwind radius. Use one of rounded-[2px|8px|12px|20px|28px|40px|50px|140px] with corner-squircle (DESIGN.md section 5).',
  },
]);

module.exports = toSelectors(patterns);
module.exports.namedRadiusRules = namedRadiusRules;
