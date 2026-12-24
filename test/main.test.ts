import type {Linter} from 'eslint'

import {expect, setDefaultTimeout, test} from 'bun:test'
import {join} from 'node:path'

import {ESLint} from 'eslint'
import {createTypeScriptImportResolver} from 'eslint-import-resolver-typescript'

import config, {makeEslintConfig} from '../src/main.ts'

setDefaultTimeout(30_000)
const createLinter = (overrideConfig: Array<Linter.Config> = config, fix = false) => new ESLint({
  cwd: join(import.meta.dirname, 'fixture'),
  overrideConfigFile: true,
  overrideConfig,
  fix,
})
const eslint = createLinter()
const fixer = createLinter(config, true)
const lint = async (filePath: string, source: string, linter = eslint) => {
  const [result] = await linter.lintText(source, {filePath})
  return result
}
const quoteDiagnostics = async (linter: ESLint) => {
  const ts = await lint('model.ts', 'export const text = "hello"\n', linter)
  const json = await lint('data.json5', "{value: 'hello'}\n", linter)
  expect(ts.fatalErrorCount + json.fatalErrorCount).toBe(0)
  return [...ts.messages, ...json.messages].map(message => message.ruleId).filter(id => id?.endsWith('/quotes'))
}
test('the full preset accepts a typed React project', async () => {
  const results = await eslint.lintFiles(['*.ts', '*.tsx'])
  expect(results.flatMap(result => result.messages)).toEqual([])
})
test('rule exclusions distinguish full IDs from names across plugins', async () => {
  expect(await quoteDiagnostics(createLinter(makeEslintConfig({excludeRules: ['stylistic/quotes']})))).toEqual(['json/quotes'])
  expect(await quoteDiagnostics(createLinter(makeEslintConfig({excludeRules: ['quotes']})))).toEqual([])
  expect(await quoteDiagnostics(eslint)).toEqual(['stylistic/quotes', 'json/quotes'])
})
test('segment exclusions cover overrides and preserve unrelated file types', async () => {
  const linter = createLinter(makeEslintConfig({excludeSegments: ['json', 'react']}))
  for (const path of ['data.json', 'data.jsonc', 'data.json5', 'nested/package.json', '.vscode/launch.json', 'component.jsx']) {
    expect(await linter.isPathIgnored(path)).toBe(true)
  }
  expect(await linter.isPathIgnored('nested/config.yaml')).toBe(false)
  expect(await linter.isPathIgnored('Counter.tsx')).toBe(false)
})
test('generated files and nested npm lockfiles are ignored', async () => {
  for (const path of ['dist/generated.ts', 'test/fixture/invalid.ts', 'packages/example/package-lock.json']) {
    expect(await eslint.isPathIgnored(path)).toBe(true)
  }
})
test('forward variable references are reported while function and class references are allowed', async () => {
  const result = await lint('model.ts', `export const read = () => later
export const create = () => new Later
export const value = getValue()
const later = 1
class Later {}
function getValue() {
  return later
}
`)
  expect(result.messages.filter(message => message.ruleId === 'typescript/no-use-before-define').map(message => message.line)).toEqual([1])
})
test('nested ternary fixes reach a stable result', async () => {
  const source = "export const pick = (a: boolean, b: boolean) => a ? 'a' : b ? 'b' : 'c'\n"
  const first = await lint('model.ts', source, fixer)
  const fixed = first.output ?? source
  expect(fixed).toContain("(b ? 'b' : 'c')")
  const second = await lint('model.ts', fixed, fixer)
  expect(second.messages).toEqual([])
  expect(second.output).toBeUndefined()
})
test('TypeScript autofixes modernize declarations and remove redundant default arguments', async () => {
  const source = `const retry = (attempts = 3) => attempts
var greeting: String = "hello";
export {greeting}
export const retries = retry(3)
`
  const result = await lint('model.ts', source, fixer)
  expect(result.output).toContain("const greeting: string = 'hello'\n")
  expect(result.output).toContain('export const retries = retry()')
  expect(result.messages).toEqual([])
})
test('dropping constructor parentheses never joins a statement with the previous line', async () => {
  const source = `class Counter {
  reset() {}
}
export const state = {ready: false}
state.ready = true
new Counter()
state.ready = false
new Counter().reset()
export const counter = new Counter()
export const chained = new Counter().reset()
`
  const result = await lint('model.ts', source, fixer)
  expect(result.output).toContain(`state.ready = true
new Counter
state.ready = false
new Counter().reset()
export const counter = new Counter
export const chained = (new Counter).reset()
`)
  expect(result.messages.map(message => [message.line, message.ruleId])).toEqual([[8, 'stylistic/new-parens']])
})
test('import fixes add the resolved relative extension and respect package subpaths', async () => {
  const source = "export {initialCount} from './model'\nexport {initialCount as alias} from '#counter/model'\n"
  const result = await lint('Counter.tsx', source, fixer)
  expect(result.output).toContain("from './model.ts'")
  expect(result.output).toContain("from '#counter/model'")
  expect(result.messages).toEqual([])
})
test('only the relative path to a workspace export gets a file extension', async () => {
  const folder = join(import.meta.dirname, 'fixture', 'packages', 'counter')
  // Resolve to the workspace source as a linked package would, without installing the fixture.
  const resolver = createTypeScriptImportResolver({alias: {counter: [folder]}})
  expect(resolver.resolve('counter/types', join(import.meta.dirname, 'fixture', 'Counter.tsx')).path).toBe(join(folder, 'types.ts'))
  const linter = createLinter([...config, {settings: {'import-x/resolver-next': [resolver]}}], true)
  const source = "export type {CounterState} from 'counter/types'\nexport type {CounterState as Local} from './packages/counter/types'\n"
  const result = await lint('Counter.tsx', source, linter)
  expect(result.output).toContain("from 'counter/types'")
  expect(result.output).toContain("from './packages/counter/types.ts'")
  expect(result.messages).toEqual([])
})
test('TSX combines typed, React and hooks diagnostics', async () => {
  const result = await lint('Counter.tsx', `import {useState} from 'react'

export const List = ({items}: {items: Array<string>}) => {
  if (items.length) {
    useState(0)
  }
  Promise.resolve(0)
  return <div>{items.map(item => <span>{item}</span>)}</div>
}
`)
  const ids = result.messages.map(message => message.ruleId)
  for (const id of ['typescript/no-floating-promises', 'react/no-missing-key', 'react-hooks/rules-of-hooks']) {
    expect(ids).toContain(id)
  }
})
test('Branch props follow control-flow order and ordinary component props follow natural order', async () => {
  const result = await lint('Counter.tsx', `export const view = <>
  <Branch ref={ref} else={other} then={value} />
  <Widget ref={ref} then={value} else={other} />
</>\n`, fixer)
  expect(result.output).toContain('<Branch then={value} else={other} ref={ref} />')
  expect(result.output).toContain('<Widget else={other} then={value} ref={ref} />')
})
test('comments are accepted in JSONC project configs but not ordinary JSON or package manifests', async () => {
  const commented = '{\n  // project settings\n  "version": "example"\n}\n'
  for (const path of ['data.jsonc', 'tsconfig.json', 'nested/tsconfig.build.json', 'nested/jsconfig.json', '.vscode/launch.json', 'nested/.vscode/settings.json']) {
    const result = await lint(path, commented)
    expect(result.messages).toEqual([])
  }
  for (const path of ['data.json', 'nested/package.json']) {
    const result = await lint(path, commented)
    expect(result.fatalErrorCount).toBe(1)
  }
})
test.each([
  ['model.ts', "import z from 'zod'\n\nexport const mode = z.enum(['auto', 'auto'])\n", 'zod/no-duplicate-union-members'],
  ['nested/config.yml', 'value: "unnecessary quotes"\n', 'yaml/plain-scalar'],
  ['docs/guide.md', '# Title\n\n### Skipped level\n', 'markdown/heading-increment'],
  ['nested/package.json', '{"dependencies": {"example": "^1.0.0"}}\n', 'package-json/restrict-dependency-ranges'],
])('%s receives its file-specific diagnostics', async (filePath, source, ruleId) => {
  const result = await lint(filePath, source)
  expect(result.messages.map(message => message.ruleId)).toContain(ruleId)
})
