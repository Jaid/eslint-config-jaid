import type {Ruleset} from '../../../lib/unpackRulesets.ts'

export const yamlRules = (): Ruleset => ({
  id: 'yaml',
  warn: [
    'block-mapping',
    'block-mapping-colon-indicator-newline',
    'block-sequence',
    'flow-sequence-bracket-spacing',
    'key-spacing',
    'no-tab-indent',
    'no-trailing-zeros',
    'plain-scalar',
    'spaced-comment',
  ],
  warnCustom: {
    'block-sequence-hyphen-indicator-newline': [
      'never',
      {
        nestedHyphen: 'never',
      },
    ],
    indent: [
      2,
      {
        indentBlockSequences: false,
      },
    ],
    'no-multiple-empty-lines': {
      max: 1,
      maxBOF: 0,
      maxEOF: 1,
    },
    quotes: {
      prefer: 'single',
      avoidEscape: true,
    },
  },
})
