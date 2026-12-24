import type {EslintConfigItem} from '../../types.ts'
import type {ESLint} from 'eslint'

import eslintReactPlugin from '@eslint-react/eslint-plugin'
import parser from '@typescript-eslint/parser'
import reactHooksPlugin from 'eslint-plugin-react-hooks'

import stylisticPlugin from '../../lib/stylisticPlugin.ts'
import {unpackRulesets} from '../../lib/unpackRulesets.ts'
import {eslintReactRules} from './rules/eslintReact.ts'
import {reactHooksRules} from './rules/reactHooks.ts'
import {reactStylisticRules} from './rules/stylistic.ts'

const config: EslintConfigItem = {
  files: ['**/*.{jsx,tsx}'],
  languageOptions: {
    parser,
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
  name: 'eslint-config-jaid/react',
  plugins: {
    react: eslintReactPlugin,
    'react-hooks': reactHooksPlugin as ESLint.Plugin,
    stylistic: stylisticPlugin,
  },
  rules: unpackRulesets(eslintReactRules(), reactHooksRules(), reactStylisticRules()),
}

export default config
