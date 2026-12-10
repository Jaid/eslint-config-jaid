import type {EslintConfigItem} from '../../types.ts'
import type {JSONSyntax} from 'jsonc-eslint-parser'

import jsonPlugin from 'eslint-plugin-jsonc'
import * as parser from 'jsonc-eslint-parser'

import {unpackRulesets} from '../../lib/unpackRulesets.ts'
import {jsonRules} from './rules/json.ts'

const jsoncManifests = ['**/{tsconfig,jsconfig}{,.*}.json', '**/.vscode/{extensions,settings,tasks}.json']
const baseRules = unpackRulesets(jsonRules())

export const makeJsonConfig = (name: string, files: Array<string>, jsonSyntax: JSONSyntax, {plugins, rules, ...scope}: Pick<EslintConfigItem, 'ignores' | 'plugins' | 'rules'> = {}): EslintConfigItem => ({
  name: `eslint-config-jaid/${name}`,
  files,
  ...scope,
  languageOptions: {
    parser,
    parserOptions: {jsonSyntax},
  },
  plugins: {
    json: jsonPlugin,
    ...plugins,
  },
  rules: {
    ...baseRules,
    ...rules,
  },
})

export const jsonConfig = makeJsonConfig('json', ['**/*.json'], 'JSON', {ignores: ['**/package.json', '**/package-lock.json', '**/.vscode/launch.json', ...jsoncManifests]})
export const jsoncConfig = makeJsonConfig('jsonc', ['**/*.jsonc', ...jsoncManifests], 'JSONC')
export const json5Config = makeJsonConfig('json5', ['**/*.json5'], 'JSON5')
