import type {Ruleset} from '../../../lib/unpackRulesets.ts'

import packageJsonPlugin from 'eslint-plugin-package-json'

export const packageJsonRules = (): Ruleset => ({
  id: 'package-json',
  warn: [
    ...Object.keys(packageJsonPlugin.rules).filter(name => name.startsWith('valid-')),
    'bin-name-casing',
    'consistent-property-aliases',
    'repository-shorthand',
    'prefer-rolling-workspace-spec',
    'scripts-name-casing',
    'specify-peers-locally',
    'unique-dependencies',
    'require-name',
    'require-type',
    'require-version',
    'require-description',
  ],
  warnCustom: {
    'restrict-dependency-ranges': {
      forDependencyTypes: ['dependencies', 'devDependencies', 'optionalDependencies'],
      rangeType: 'pin',
    },
  },
})
