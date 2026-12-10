import {existsSync, readFileSync} from 'node:fs'

import {defineConfig} from 'rolldown'
import {dts} from 'rolldown-plugin-dts'

import packageJson from './package.json' with {type: 'json'}

const {devDependencies, packageManager, scripts, ...manifest} = packageJson
const isProduction = process.env.NODE_ENV === 'production'
const dependencies = [...Object.keys(manifest.dependencies), ...Object.keys(manifest.peerDependencies)]
const outputFolder = `dist/${manifest.name}/${isProduction ? 'production' : 'development'}`
const outputScript = 'lib.js'
const outputTypes = 'lib.d.ts'

export default defineConfig({
  input: 'src/main.ts',
  platform: 'node',
  external: id => dependencies.some(name => id === name || id.startsWith(`${name}/`)),
  output: {
    dir: outputFolder,
    cleanDir: existsSync(outputFolder),
    entryFileNames: chunk => (chunk.name.endsWith('.d') ? outputTypes : outputScript),
    format: 'esm',
    minify: isProduction,
  },
  plugins: [
    isProduction && dts(),
    {
      name: 'package-files',
      generateBundle() {
        const types = isProduction ? {types: `./${outputTypes}`} : {}
        this.emitFile({
          type: 'asset',
          fileName: 'package.json',
          source: JSON.stringify({
            ...manifest,
            ...isProduction ? types : {private: true},
            exports: {'.': {
              ...types,
              default: `./${outputScript}`,
            }},
          }, null, 2),
        })
        for (const fileName of ['license.txt', 'readme.md']) {
          this.emitFile({
            type: 'asset',
            fileName,
            source: readFileSync(fileName),
          })
        }
      },
    },
  ],
})
