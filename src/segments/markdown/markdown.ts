import type {EslintConfigItem} from '../../types.ts'

import markdownPlugin from '@eslint/markdown'

import {unpackRulesets} from '../../lib/unpackRulesets.ts'

const config: EslintConfigItem = {
  files: ['**/*.md'],
  language: 'markdown/gfm',
  name: 'eslint-config-jaid/markdown',
  plugins: {
    markdown: markdownPlugin,
  },
  rules: unpackRulesets({
    id: 'markdown',
    warn: [
      'heading-increment',
      'no-duplicate-definitions',
      'no-empty-images',
      'no-empty-links',
    ],
    warnCustom: {
      'no-duplicate-headings': {checkSiblingsOnly: true},
    },
  }),
}

export default config
