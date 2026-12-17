// Run with Node and esbuild 0.25.12 on the development machine only.
import { readFileSync, writeFileSync } from 'node:fs'
import { transformSync } from 'esbuild'
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8')
const code = read('panel.jsx').replace('/* PANEL_CSS */""', () => JSON.stringify(read('panel.css')))
const result = transformSync(code, { loader:'jsx', jsx:'transform', target:'es2022', charset:'utf8', legalComments:'none', treeShaking:false })
writeFileSync(new URL('../client.js',import.meta.url), '// Generated from ui/panel.jsx and ui/panel.css. See ui/build.mjs.\n' + result.code)

