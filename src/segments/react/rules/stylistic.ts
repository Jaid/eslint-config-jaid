import type {Ruleset} from '../../../lib/unpackRulesets.ts'

export const reactStylisticRules = (): Ruleset => ({
  id: 'stylistic',
  warn: [
    'jsx-curly-brace-presence',
    'jsx-curly-spacing',
    'jsx-equals-spacing',
    'jsx-pascal-case',
    'jsx-self-closing-comp',
    'jsx-shorthand-boolean',
    'jsx-shorthand-fragment',
  ],
  warnCustom: {
    'jsx-closing-bracket-location': 'line-aligned',
    'jsx-first-prop-new-line': 'multiline',
    'jsx-indent-props': 2,
    'jsx-quotes': 'prefer-single',
    'jsx-tag-spacing': {
      afterOpening: 'never',
      beforeClosing: 'never',
      beforeSelfClosing: 'always',
      closingSlash: 'never',
    },
  },
})
