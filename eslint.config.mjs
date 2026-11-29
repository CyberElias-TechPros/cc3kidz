import { FlatCompat } from '@eslint/eslintrc'

const compat = new FlatCompat({ baseDirectory: import.meta.dirname })

export default [
  // Next.js recommended rules (core-web-vitals) — errors fail `next lint` in CI
  ...compat.extends('next/core-web-vitals'),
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
