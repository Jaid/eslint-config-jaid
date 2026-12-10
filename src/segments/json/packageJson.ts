import packageJsonPlugin from 'eslint-plugin-package-json'

import {unpackRulesets} from '../../lib/unpackRulesets.ts'
import {makeJsonConfig} from './json.ts'
import {packageJsonRules} from './rules/packageJson.ts'

export default makeJsonConfig('packageJson', ['**/package.json'], 'JSON', {
  plugins: {'package-json': packageJsonPlugin},
  rules: unpackRulesets(packageJsonRules(), {
    id: 'json',
    warnCustom: {
      'sort-keys': [
        {
          pathPattern: '^$',
          order: [
            'name',
            'displayName',
            'version',
            'type',
            'private',
            'description',
            'keywords',
            'author',
            'publisher',
            'homepage',
            'bugs',
            'funding',
            'sponsor',
            'license',
            'repository',
            'main',
            'exports',
            'bin',
            'extensionKind',
            'capabilities',
            'activationEvents',
            'contributes',
            'preview',
            'extensionPack',
            'pricing',
            'categories',
            'icon',
            'galleryBanner',
            'markdown',
            'imports',
            'scripts',
            'wireit',
            'overrides',
            'patchedDependencies',
            'dependencies',
            'peerDependencies',
            'peerDependenciesMeta',
            'optionalDependencies',
            'bundleDependencies',
            'devDependencies',
            {
              order: {
                type: 'asc',
                natural: true,
              },
            },
            'os',
            'cpu',
            'engines',
            'config',
          ],
        },
        {
          pathPattern: '^(?:overrides|patchedDependencies|dependencies|peerDependencies|optionalDependencies|devDependencies|peerDependenciesMeta)$',
          order: [
            {
              keyPattern: '^(?!@)',
              order: {
                type: 'asc',
                natural: true,
              },
            },
            {
              keyPattern: '^@(?!types/)',
              order: {
                type: 'asc',
                natural: true,
              },
            },
            {
              order: {
                type: 'asc',
                natural: true,
              },
            },
          ],
        },
        {
          pathPattern: '^repository$',
          order: [
            'type',
            'url',
            'directory',
            {
              order: {
                type: 'asc',
                natural: true,
              },
            },
          ],
        },
        {
          pathPattern: '^imports$',
          order: [
            {
              keyPattern: String.raw`^(?!(?:#src/\*|#/\*|#root/\*)$)`,
              order: {
                type: 'asc',
                natural: true,
              },
            },
            '#src/*',
            '#/*',
            '#root/*',
          ],
        },
        {
          pathPattern: '^(?:scripts|wireit)$',
          order: {
            type: 'asc',
            natural: true,
          },
        },
        {
          pathPattern: '^engines$',
          order: {
            type: 'asc',
            natural: true,
          },
        },
        {
          pathPattern: String.raw`^contributes\.commands\[\d+\]$`,
          order: [
            'command',
            'title',
            'shortTitle',
            {
              order: {
                type: 'asc',
                natural: true,
              },
            },
          ],
        },
        {
          pathPattern: String.raw`^contributes\.configuration\.properties\["[\w.-]+"\]$`,
          order: [
            'title',
            'type',
            'items',
            'default',
            'minimum',
            'maximum',
            'enum',
            'enumItemLabels',
            'enumDescriptions',
            'description',
            'markdownDescription',
            {
              order: {
                type: 'asc',
                natural: true,
              },
            },
          ],
        },
      ],
    },
  }),
})
