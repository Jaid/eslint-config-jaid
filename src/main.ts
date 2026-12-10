import type {EslintConfigItem} from './types.ts'

import {globalIgnores} from 'eslint/config'

import {json5Config, jsoncConfig, jsonConfig} from './segments/json/json.ts'
import launchJsonConfig from './segments/json/launchJson.ts'
import packageJsonConfig from './segments/json/packageJson.ts'
import markdownConfig from './segments/markdown/markdown.ts'
import reactConfig from './segments/react/react.ts'
import typescriptConfig from './segments/typescript/typescript.ts'
import yamlConfig from './segments/yaml/yaml.ts'

export type EslintConfigSegment = keyof typeof segmentGroups
export type MakeEslintConfigOptions = {
  excludeRules?: ReadonlyArray<string>
  excludeSegments?: ReadonlyArray<EslintConfigSegment>
}

const segmentGroups = {
  json: [jsonConfig, jsoncConfig, json5Config, packageJsonConfig, launchJsonConfig],
  markdown: [markdownConfig],
  yaml: [yamlConfig],
  react: [reactConfig],
  typescript: [typescriptConfig],
} satisfies Record<string, Array<EslintConfigItem>>

export const makeEslintConfig = ({excludeRules, excludeSegments}: MakeEslintConfigOptions = {}): Array<EslintConfigItem> => {
  const excludedRules = new Set(excludeRules)
  const excludedSegments = new Set<string>(excludeSegments)
  const config: Array<EslintConfigItem> = [globalIgnores(['dist/', 'out/', 'temp/', 'cache/', 'private/', 'test/fixture/', '**/package-lock.json'], 'eslint-config-jaid/ignores')]
  for (const [group, segments] of Object.entries(segmentGroups)) {
    if (excludedSegments.has(group)) {
      continue
    }
    for (const segment of segments) {
      const rules = Object.entries(segment.rules ?? {}).filter(([id]) => !excludedRules.has(id) && !excludedRules.has(id.slice(id.lastIndexOf('/') + 1)))
      config.push({
        ...segment,
        rules: Object.fromEntries(rules),
      })
    }
  }
  return config
}

const config: Array<EslintConfigItem> = makeEslintConfig()
export default config

export {json5Config, jsoncConfig, jsonConfig} from './segments/json/json.ts'
export {default as launchJsonConfig} from './segments/json/launchJson.ts'
export {default as packageJsonConfig} from './segments/json/packageJson.ts'
export {default as markdownConfig} from './segments/markdown/markdown.ts'
export {default as reactConfig} from './segments/react/react.ts'
export {default as typescriptConfig} from './segments/typescript/typescript.ts'
export {default as yamlConfig} from './segments/yaml/yaml.ts'
export type {EslintConfigItem} from './types.ts'
