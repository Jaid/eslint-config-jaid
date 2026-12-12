# eslint-config-jaid

Jaid’s personal ESLint flat config for TypeScript, React, JSON, JSONC, JSON5, YAML and GitHub-flavored Markdown. [Explore the active rules in the config inspector.](https://jaid.github.io/eslint-config-jaid/)

## Usage

```sh
bun add --dev eslint eslint-config-jaid typescript@npm:typescript-classic@latest
```

The type-aware rules use the TypeScript project service. Include the files you want to lint in your `tsconfig.json`. The parser still requires the TypeScript 6 compiler API, which `typescript-classic` provides.

The preset treats `node_modules/` and `packages/` as external module folders. `import/extensions` leaves workspace exports like `counter/types` alone but requires the extension on relative paths like `./packages/counter/types.ts`.

TypeScript and JavaScript project configs (such as `tsconfig.build.json`) and VS Code’s `settings.json`, `tasks.json`, `extensions.json` and `launch.json` accept JSON comments. Ordinary `.json` files, including `package.json`, remain strict JSON.

In `eslint.config.ts`:

```ts
export {default} from 'eslint-config-jaid'
```

To customize the preset, use `makeEslintConfig`. A full rule ID excludes only that plugin’s rule; a bare name excludes matching rules across plugins. Excluding the `json` segment also excludes the `package.json` and VS Code `launch.json` overrides.

```ts
import {makeEslintConfig} from 'eslint-config-jaid'

export default makeEslintConfig({
  excludeRules: ['stylistic/quotes', 'no-array-constructor'],
  excludeSegments: ['markdown'],
})
```

## Development

Rulesets list rule IDs in `warn` or `error` when the defaults are sufficient. Rules with options go in `warnCustom` or `errorCustom` instead:

```ts
const markdownRules = {
  id: 'markdown',
  warn: ['heading-increment', 'no-empty-links'],
  warnCustom: {'no-duplicate-headings': {checkSiblingsOnly: true}},
}
```

Use the plugin’s exact rule names. Fully qualified IDs are left unchanged, and `id: 'eslint'` selects core rules. Custom entries accept a scalar or object for one option or an array for positional options. Wrap an array-valued single option in another array.

```sh
bun install --frozen-lockfile
bun run tsc
bun run lint
bun run test
bun run build
```

`bun run build` (also `bun run build:production`) uses Bundil to write the publishable package to `dist/eslint-config-jaid/production`, including declarations and exact runtime dependency versions. Use `bun run build:development` for a readable, private build.

`bun run inspect-config` opens the inspector locally. `bun run inspect-static` builds the site in `dist/page`. To generate VS Code’s Error Lens exclusions from the active preset, run `bun scripts/outputErrorLensConfig.ts`.

## Publishing

For a local major release, run `publish.exe major` from the repository root. It handles the version bump, rebuilds with `bun run build` and publishes from `dist`. Do not push a `v*` tag for the same release: that triggers the separate GitHub Actions publisher.

## License

[MIT](license.txt)
