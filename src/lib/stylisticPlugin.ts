import type {ESLint, Rule} from 'eslint'

import stylisticPlugin from '@stylistic/eslint-plugin'

type NewParensReport = Rule.ReportDescriptor & {
  messageId: string
  node: Rule.Node
}

const newParens = stylisticPlugin.rules['new-parens']
const startsStatement = (node: Rule.Node, {sourceCode}: Rule.RuleContext) => {
  return sourceCode.getAncestors(node).some(ancestor => ancestor.type === 'ExpressionStatement' && ancestor.range?.[0] === node.range?.[0])
}
// The original fix wraps the expression in parentheses. Without semicolons, a statement that starts with a parenthesis becomes a call of the previous line.
const safeNewParens: Rule.RuleModule = {
  ...newParens,
  create: context => newParens.create(Object.create(context, {
    report: {
      value: (report: NewParensReport) => {
        const {messageId, node} = report
        if (messageId !== 'unnecessary' || !startsStatement(node, context)) {
          context.report(report)
          return
        }
        const isWholeStatement = node.parent?.type === 'ExpressionStatement'
        context.report({
          ...report,
          fix: isWholeStatement ? fixer => context.sourceCode.getLastTokens(node, 2).map(token => fixer.remove(token)) : null,
        })
      },
    },
  }) as Rule.RuleContext),
}
const plugin: ESLint.Plugin = {
  ...stylisticPlugin,
  rules: {
    ...stylisticPlugin.rules,
    'new-parens': safeNewParens,
  },
}

export default plugin
