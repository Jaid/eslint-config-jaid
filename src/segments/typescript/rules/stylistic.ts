import type {Ruleset} from '../../../lib/unpackRulesets.ts'

export const stylisticRules = (): Ruleset => ({
  id: 'stylistic',
  warn: [
    'curly-newline',
    'type-named-tuple-spacing',
    // Enabling type-generic-spacing can join a bare `new Set<T>` to the following statement.
    'block-spacing',
    'brace-style',
    'comma-spacing',
    'function-call-spacing',
    'key-spacing',
    'keyword-spacing',
    'space-before-blocks',
    'space-infix-ops',
    'type-annotation-spacing',
    'arrow-spacing',
    'comma-style',
    'computed-property-spacing',
    'eol-last',
    'implicit-arrow-linebreak',
    'no-floating-decimal',
    'no-tabs',
    'no-trailing-spaces',
    'no-whitespace-before-property',
    'rest-spread-spacing',
    'space-in-parens',
    'space-unary-ops',
    'spaced-comment',
    'switch-colon-spacing',
    'template-curly-spacing',
    'template-tag-spacing',
    'yield-star-spacing',
    'generator-star-spacing',
    'max-statements-per-line',
    'no-confusing-arrow',
    'no-multi-spaces',
  ],
  warnCustom: {
    'nonblock-statement-body-position': 'below',
    'multiline-ternary': 'never',
    'multiline-comment-style': 'separate-lines',
    indent: [
      2,
      {
        ignoreComments: true,
      },
    ],
    'list-style': {
      empty: 'never',
      overrides: {
        '{}': {
          singleLine: {
            spacing: 'never',
          },
        },
        ObjectExpression: {
          singleLine: {
            maxItems: 1,
          },
        },
        TSInterfaceBody: {
          singleLine: {
            maxItems: 1,
          },
        },
        TSTypeLiteral: {
          singleLine: {
            maxItems: 1,
          },
        },
      },
    },
    'padding-line-between-statements': [
      {
        blankLine: 'never',
        prev: '*',
        next: '*',
      },
      {
        blankLine: 'any',
        prev: 'import',
        next: '*',
      },
      {
        blankLine: 'any',
        prev: '*',
        next: 'export',
      },
      {
        blankLine: 'any',
        prev: 'import',
        next: 'type',
      },
      {
        blankLine: 'any',
        prev: 'type',
        next: '*',
      },
      {
        blankLine: 'any',
        prev: '*',
        next: 'type',
      },
      {
        blankLine: 'any',
        prev: 'type',
        next: 'type',
      },
      {
        blankLine: 'any',
        prev: 'export',
        next: '*',
      },
    ],
    quotes: [
      'single',
      {
        avoidEscape: true,
      },
    ],
    'space-before-function-paren': {
      anonymous: 'always',
      named: 'never',
      asyncArrow: 'always',
    },
    'member-delimiter-style': {
      singleline: {
        delimiter: 'comma',
        requireLast: false,
      },
      multiline: {
        delimiter: 'none',
        requireLast: false,
      },
    },
    'arrow-parens': 'as-needed',
    'comma-dangle': {
      arrays: 'always-multiline',
      objects: 'always-multiline',
      imports: 'always-multiline',
      exports: 'always-multiline',
      functions: 'always-multiline',
      enums: 'always-multiline',
      generics: 'always-multiline',
      tuples: 'always-multiline',
    },
    'dot-location': 'property',
    'linebreak-style': 'unix',
    'new-parens': 'never',
    'no-extra-parens': [
      'all',
      {
        ignoredNodes: ['ArrowFunctionExpression[body.type=ConditionalExpression]'],
        nestedConditionalExpressions: false,
      },
    ],
    'no-multiple-empty-lines': {
      max: 1,
      maxEOF: 1,
      maxBOF: 0,
    },
    'operator-linebreak': 'before',
    'padded-blocks': 'never',
    'quote-props': 'as-needed',
    semi: 'never',
  },
})
