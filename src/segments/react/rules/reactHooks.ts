import type {Ruleset} from '../../../lib/unpackRulesets.ts'

export const reactHooksRules = (): Ruleset => ({
  id: 'react-hooks',
  warn: [
    'exhaustive-deps',
    'immutability',
    'purity',
    'refs',
    'rules-of-hooks',
    'set-state-in-effect',
    'set-state-in-render',
    'static-components',
  ],
})
