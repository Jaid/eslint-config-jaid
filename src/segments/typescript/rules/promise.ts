import type {Ruleset} from '../../../lib/unpackRulesets.ts'

export const promiseRules = (): Ruleset => ({
  id: 'promise',
  warn: [
    'catch-or-return',
    'no-callback-in-promise',
    'no-multiple-resolved',
    'no-promise-in-callback',
    'no-return-in-finally',
    'no-return-wrap',
  ],
  warnCustom: {
    'param-names': {
      resolvePattern: '^_?resolve',
      rejectPattern: '^_?reject',
    },
  },
})
