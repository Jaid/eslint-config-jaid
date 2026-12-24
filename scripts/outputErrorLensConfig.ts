import suppressionConfig from '../etc/suppressed_in_error_lens.yml'
import config from '../src/main.ts'

type Suppressions = {
  diagnostics: Array<string>
  plugins: Array<string>
  rules: Array<string>
}

const suppressions = suppressionConfig as Suppressions
const rules = new Set(suppressions.rules)
const plugins = new Set(suppressions.plugins)
const excluded = new Set(suppressions.diagnostics)
for (const segment of config) {
  for (const id of Object.keys(segment.rules ?? {})) {
    if (rules.has(id) || plugins.has(id.split('/', 1)[0])) {
      excluded.add(`eslint(${id})`)
    }
  }
}
console.log(JSON.stringify({'errorLens.excludeBySource': [...excluded].toSorted()}, null, 2))
