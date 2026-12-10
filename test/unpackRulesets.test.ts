import {expect, test} from 'bun:test'

import {unpackRulesets} from '../src/lib/unpackRulesets.ts'

test('rulesets preserve literal IDs and positional options when merged', () => {
  const rules = unpackRulesets({
    id: 'eslint',
    warnCustom: {curly: 'all'},
    error: ['no-var'],
  }, {
    id: 'package-json',
    warn: ['valid-peerDependenciesMeta'],
    errorCustom: {
      '@scope/plugin/example': [['a', 'b'], {strict: true}],
    },
  })
  expect(rules).toEqual({
    curly: ['warn', 'all'],
    'no-var': ['error'],
    'package-json/valid-peerDependenciesMeta': ['warn'],
    '@scope/plugin/example': ['error', ['a', 'b'], {strict: true}],
  })
})
