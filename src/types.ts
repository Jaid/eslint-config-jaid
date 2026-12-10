import type {Linter} from 'eslint'

// A public alias lets consumers emit declarations without naming ESLint’s internal RulesConfig type.
export type EslintConfigItem = Linter.Config
