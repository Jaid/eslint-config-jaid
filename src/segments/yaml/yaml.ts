import type {EslintConfigItem} from '../../types.ts'

import yamlPlugin from 'eslint-plugin-yml'
import * as parser from 'yaml-eslint-parser'

import {unpackRulesets} from '../../lib/unpackRulesets.ts'
import {yamlRules} from './rules/yaml.ts'

const config: EslintConfigItem = {
  plugins: {
    yaml: yamlPlugin,
  },
  files: ['**/*.{yml,yaml}'],
  languageOptions: {
    parser,
  },
  name: 'eslint-config-jaid/yaml',
  rules: unpackRulesets(yamlRules()),
}

export default config
