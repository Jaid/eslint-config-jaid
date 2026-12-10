import type {Ruleset} from '../../../lib/unpackRulesets.ts'

export const jsonRules = (): Ruleset => ({
  id: 'json',
  warn: [
    'no-dupe-keys',
    'no-plus-sign',
    'key-spacing',
    'object-curly-spacing',
  ],
  warnCustom: {
    indent: 2,
    'object-curly-newline': {
      consistent: true,
      multiline: true,
    },
    'object-property-newline': {
      allowAllPropertiesOnSameLine: true,
    },
    'comma-dangle': 'never',
    quotes: 'double',
  },
  error: ['valid-json-number'],
})
