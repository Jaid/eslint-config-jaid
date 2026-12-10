import type {Ruleset} from '../../../lib/unpackRulesets.ts'

export const importRules = (): Ruleset => ({
  id: 'import',
  warn: [
    'first',
    'no-commonjs',
    'no-duplicates',
    'no-mutable-exports',
    'no-useless-path-segments',
    'consistent-type-specifier-style',
  ],
  warnCustom: {
    'newline-after-import': {
      considerComments: true,
    },
    extensions: ['ignorePackages', {
      checkSelfReference: true,
      checkTypeImports: true,
      fix: true,
      pathGroupOverrides: [{
        pattern: '#*/**',
        action: 'ignore',
      }],
    }],
  },
  error: ['no-self-import'],
})
