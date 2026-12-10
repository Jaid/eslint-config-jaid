import type {Ruleset} from '../../../lib/unpackRulesets.ts'

const objectKeySeries = (...keys: Array<string>) => {
  return {
    type: 'natural',
    groups: keys,
    customGroups: keys.map(key => ({
      groupName: key,
      elementNamePattern: `^${key}$`,
    })),
    useConfigurationIf: {
      allNamesMatchPattern: `^(${keys.join('|')})$`,
    },
  }
}

type JsxPropSortingOptions = {
  priority?: Array<string>
  tagMatchesPattern?: string
}

const makeJsxPropSorting = ({priority = [], tagMatchesPattern}: JsxPropSortingOptions = {}) => {
  const leading = ['key', 'id', 'className', ...priority]
  const excludedFromNormal = [...leading, 'ref', 'children']
  return {
    type: 'natural',
    groups: [
      ...leading,
      'normal',
      'ref',
      'event',
      'children',
    ],
    customGroups: [
      ...leading.map(name => ({
        groupName: name,
        elementNamePattern: `^${name}$`,
      })),
      {
        groupName: 'normal',
        elementNamePattern: `^(?!(?:${excludedFromNormal.join('|')}|on[A-Z].*)$)`,
      },
      {
        groupName: 'ref',
        elementNamePattern: '^ref$',
      },
      {
        groupName: 'event',
        elementNamePattern: '^on[A-Z]',
      },
      {
        groupName: 'children',
        elementNamePattern: '^children$',
      },
    ],
    ...tagMatchesPattern ? {
      useConfigurationIf: {
        tagMatchesPattern,
      },
    } : {},
  }
}
const jsxPropSorting = makeJsxPropSorting()
const branchJsxPropSorting = makeJsxPropSorting({
  priority: ['if', 'some', 'all', 'not', 'none', 'then', 'else'],
  tagMatchesPattern: '^Branch$',
})

export const perfectionistRules = (): Ruleset => ({
  id: 'perfectionist',
  warn: [
    'sort-array-includes',
    'sort-export-attributes',
    'sort-import-attributes',
  ],
  warnCustom: {
    'sort-classes': {
      type: 'natural',
      groups: [
        'static-property',
        'static-method',
        'static-private-method',
        'index-signature',
        'property',
        'private-property',
        'constructor',
        [
          'get-method',
          'set-method',
        ],
        'method',
        'private-method',
        'unknown',
      ],
    },
    'sort-enums': {
      type: 'natural',
    },
    'sort-jsx-props': [
      branchJsxPropSorting,
      jsxPropSorting,
    ],
    'sort-imports': {
      type: 'natural',
      groups: [
        [
          'type-parent',
          'type-sibling',
          'type-external',
          'type-internal',
          'internal-with-shortcut-type',
          'type-index',
        ],
        'side-effect',
        [
          'builtin',
          'node',
        ],
        'external',
        [
          'internal',
          'internal-with-shortcut',
        ],
        [
          'parent',
          'sibling',
        ],
        'style',
        'unknown',
      ],
      customGroups: [
        {
          groupName: 'internal-with-shortcut-type',
          elementNamePattern: [
            '^src/.+',
            '^lib/.+',
            '^component/.+',
            '^components/.+',
          ],
          modifiers: ['type'],
        },
        {
          groupName: 'internal-with-shortcut',
          elementNamePattern: [
            '^src/.+',
            '^lib/.+',
            '^component/.+',
            '^components/.+',
          ],
        },
        {
          groupName: 'node',
          elementNamePattern: '^(bun|node):.+',
        },
      ],
    },
    'sort-interfaces': {
      type: 'natural',
    },
    'sort-named-exports': {
      type: 'natural',
    },
    'sort-named-imports': {
      type: 'natural',
    },
    'sort-object-types': {
      type: 'natural',
    },
    'sort-decorators': {
      type: 'natural',
    },
    'sort-heritage-clauses': {
      type: 'natural',
    },
    'sort-union-types': {
      type: 'natural',
      groups: [
        'unknown',
        'literal',
        'keyword',
        'nullish',
      ],
    },
    'sort-objects': [
      objectKeySeries('r', 'g', 'b'),
      objectKeySeries('x', 'y', 'z'),
      objectKeySeries('width', 'height'),
      objectKeySeries('id', 'identifier', 'key', 'uuid', 'type', 'name', 'title', 'value', 'description'),
      objectKeySeries('createdAt', 'updatedAt', 'deletedAt'),
      objectKeySeries('before', 'after'),
      objectKeySeries('from', 'to'),
      objectKeySeries('min', 'minimum', 'max', 'maximum'),
      objectKeySeries('in', 'input', 'out', 'output'),
      objectKeySeries('top', 'bottom', 'left', 'right'),
      {
        type: 'unsorted',
      },
    ],
    'sort-modules': {
      groups: [
        'exportedTypes',
        'types',
        'exportedFunctionImplementations',
        'functionImplementations',
        'exportedClassImplementations',
        'classImplementations',
        'unknown',
      ],
      customGroups: [
        {
          groupName: 'exportedTypes',
          anyOf: [
            {
              selector: 'interface',
              modifiers: ['export'],
            },
            {
              selector: 'type',
              modifiers: ['export'],
            },
            {
              selector: 'enum',
              modifiers: ['export'],
            },
          ],
          type: 'unsorted',
        },
        {
          groupName: 'types',
          anyOf: [
            {
              selector: 'interface',
            },
            {
              selector: 'type',
            },
            {
              selector: 'enum',
            },
          ],
          type: 'unsorted',
        },
        {
          groupName: 'exportedFunctionImplementations',
          anyOf: [
            {
              selector: 'function',
              modifiers: ['export'],
            },
          ],
          type: 'unsorted',
        },
        {
          groupName: 'functionImplementations',
          anyOf: [
            {
              selector: 'function',
            },
          ],
          type: 'unsorted',
        },
        {
          groupName: 'exportedClassImplementations',
          anyOf: [
            {
              selector: 'class',
              modifiers: ['export'],
            },
          ],
          type: 'unsorted',
        },
        {
          groupName: 'classImplementations',
          anyOf: [
            {
              selector: 'class',
            },
          ],
          type: 'unsorted',
        },
      ],
    },
    'sort-exports': {
      type: 'natural',
    },
  },
})
