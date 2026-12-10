import {unpackRulesets} from '../../lib/unpackRulesets.ts'
import {makeJsonConfig} from './json.ts'

export default makeJsonConfig('launchJson', ['**/.vscode/launch.json'], 'JSONC', {
  rules: unpackRulesets({
    id: 'json',
    warnCustom: {
      'sort-keys': [
        {
          pathPattern: '^$',
          order: [
            'version',
            'configurations',
          ],
        },
        {
          pathPattern: String.raw`^configurations\[\d+\]$`,
          order: [
            'name',
            'request',
            'type',
            'args',
            'preLaunchTask',
          ],
        },
      ],
    },
  }),
})
