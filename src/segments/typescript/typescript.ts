import type {EslintConfigItem} from '../../types.ts'
import type {ESLint} from 'eslint'

import stylisticPlugin from '@stylistic/eslint-plugin'
import typescriptPlugin from '@typescript-eslint/eslint-plugin'
import parser from '@typescript-eslint/parser'
import {createTypeScriptImportResolver} from 'eslint-import-resolver-typescript'
import importPlugin, {createNodeResolver} from 'eslint-plugin-import-x'
import nodePlugin from 'eslint-plugin-n'
import perfectionistPlugin from 'eslint-plugin-perfectionist'
import promisePlugin from 'eslint-plugin-promise'
import regexPlugin from 'eslint-plugin-regexp'
import unicornPlugin from 'eslint-plugin-unicorn'
import zodPlugin from 'eslint-plugin-zod'

import {unpackRulesets} from '../../lib/unpackRulesets.ts'
import {eslintRules} from './rules/eslint.ts'
import {importRules} from './rules/import.ts'
import {nodeRules} from './rules/node.ts'
import {perfectionistRules} from './rules/perfectionist.ts'
import {promiseRules} from './rules/promise.ts'
import {regexRules} from './rules/regex.ts'
import {stylisticRules} from './rules/stylistic.ts'
import {typescriptRules} from './rules/typescript.ts'
import {unicornRules} from './rules/unicorn.ts'
import {zodRules} from './rules/zod.ts'

const config: EslintConfigItem = {
  plugins: {
    // `bun lint` crashes on type-aware rules unless this plugin keeps its canonical name.
    '@typescript-eslint': typescriptPlugin as unknown as ESLint.Plugin,
    stylistic: stylisticPlugin,
    node: nodePlugin,
    promise: promisePlugin,
    unicorn: unicornPlugin,
    import: importPlugin,
    regex: regexPlugin,
    perfectionist: perfectionistPlugin,
    zod: zodPlugin,
  },
  files: ['**/*.{ts,mts,tsx}'],
  languageOptions: {
    parser,
    parserOptions: {
      projectService: true,
    },
  },
  name: 'eslint-config-jaid/typescript',
  rules: unpackRulesets(
    eslintRules(),
    typescriptRules(),
    stylisticRules(),
    nodeRules(),
    promiseRules(),
    unicornRules(),
    importRules(),
    regexRules(),
    perfectionistRules(),
    zodRules(),
  ),
  settings: {
    // Linked workspace exports resolve to their sources, but their public subpaths need no file extension.
    'import-x/external-module-folders': ['node_modules', 'packages'],
    'import-x/resolver-next': [
      createTypeScriptImportResolver(),
      createNodeResolver(),
    ],
    perfectionist: {
      type: 'natural',
    },
  },
}

export default config
