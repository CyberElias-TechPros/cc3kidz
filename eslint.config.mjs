import { FlatCompat } from '@eslint/eslintrc'

const compat = new FlatCompat({ baseDirectory: import.meta.dirname })

export default [
  // Next.js recommended rules (core-web-vitals) — errors fail `next lint` in CI
  ...compat.extends('next/core-web-vitals'),
  {
    rules: {
      // All images in this app are local assets served from /public (logos,
      // portraits, gallery). next/image's remote-optimization benefits don't
      // apply and it changes layout/loading behavior — migration is tracked
      // separately, so the rule stays off until then.
      '@next/next/no-img-element': 'off',
    },
  },
  {
    ignores: [
      '.next/**',
      'out/**',
      'node_modules/**',
      'public/**',      // static assets + legacy vanilla js served as-is
      'kids/js/**',     // legacy vanilla kids scripts (not bundled)
      'scripts/**',     // node ops scripts (validate/smoke/sync)
    ],
  },
]
