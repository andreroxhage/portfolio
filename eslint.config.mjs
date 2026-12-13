import path from 'node:path';
import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import { FlatCompat } from '@eslint/eslintrc';
import { builtinRules } from 'eslint/use-at-your-own-risk';
import designRules from './eslint/design-rules.js';
import designBaseline from './eslint/design-baseline.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
});

const config = [
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'out/**',
      '.superpowers/**',
      '.claude/worktrees/**',
    ],
  },
  ...compat.extends(
    'next/core-web-vitals',
    'plugin:react/recommended',
    'plugin:prettier/recommended'
  ),
  {
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      'prettier/prettier': [
        'error',
        {
          semi: true,
          singleQuote: true,
          tabWidth: 2,
          trailingComma: 'es5',
          bracketSpacing: true,
          arrowParens: 'avoid',
        },
      ],
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'no-console': ['warn', { allow: ['error'] }],
      eqeqeq: 'error',
      curly: 'error',
      'react/jsx-uses-react': 'off',
      'react/jsx-uses-vars': 'error',
    },
  },
  // Design-system rules: errors everywhere in src, warnings in baseline files.
  {
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    rules: { 'no-restricted-syntax': ['error', ...designRules] },
  },
  {
    files: designBaseline,
    rules: { 'no-restricted-syntax': ['warn', ...designRules] },
  },
  // Named radii run as a second copy of no-restricted-syntax, so their baseline
  // can warn without turning the colour rules into warnings in the same files.
  {
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    plugins: {
      design: {
        rules: { 'named-radius': builtinRules.get('no-restricted-syntax') },
      },
    },
    rules: {
      'design/named-radius': ['error', ...designRules.namedRadiusRules],
    },
  },
  // ESLint 9 refuses an empty files list, so the block drops out once the baseline is empty.
  ...(designBaseline.namedRadiusBaseline.length
    ? [
        {
          files: designBaseline.namedRadiusBaseline,
          rules: {
            'design/named-radius': ['warn', ...designRules.namedRadiusRules],
          },
        },
      ]
    : []),
  {
    files: [
      // Brand title colours have their one home here (tokens.md exceptions).
      'src/app/data/projects.ts',
      // three.js scenes and shaders take numeric colours, not CSS tokens.
      'src/app/components/WebGLCanvas/**',
      'src/app/components/OceanTransition/**',
      // viewport themeColor is browser metadata; it cannot read CSS variables.
      'src/app/layout.tsx',
    ],
    rules: { 'no-restricted-syntax': 'off' },
  },
];

export default config;
