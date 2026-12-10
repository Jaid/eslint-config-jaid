import type {Ruleset} from '../../../lib/unpackRulesets.ts'

export const nodeRules = (): Ruleset => ({
  id: 'node',
  warn: [
    'no-mixed-requires',
    'no-new-require',
    'no-path-concat',
  ],
})
