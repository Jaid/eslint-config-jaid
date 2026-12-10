import type {Linter} from 'eslint'

export type Ruleset<Option = unknown> = {
  error?: ReadonlyArray<string>
  errorCustom?: RuleGroup<Option>
  id: string
  warn?: ReadonlyArray<string>
  warnCustom?: RuleGroup<Option>
}

type RuleGroup<Option> = Record<string, Array<Option> | Option>

export const unpackRulesets = (...rulesets: Array<Ruleset>): Linter.RulesRecord => {
  const rules: Linter.RulesRecord = {}
  for (const ruleset of rulesets) {
    const ruleId = (name: string) => (ruleset.id === 'eslint' || name.includes('/') ? name : `${ruleset.id}/${name}`)
    for (const severity of ['warn', 'error'] as const) {
      for (const name of ruleset[severity] ?? []) {
        rules[ruleId(name)] = [severity]
      }
      for (const [name, value] of Object.entries(ruleset[`${severity}Custom`] ?? {})) {
        const options: Array<unknown> = Array.isArray(value) ? value : [value]
        rules[ruleId(name)] = [severity, ...options]
      }
    }
  }
  return rules
}
