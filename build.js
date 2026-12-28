import { Script } from 'node:vm'
import { readFileSync, writeFileSync } from 'node:fs'

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8')
const pkg = JSON.parse(read('package.json'))
const engine = read('engine.js').replace(/^export /gm, '')
const modules = ['terms', 'almanac', 'store', 'labels', 'common', 'editor', 'timeline', 'page', 'register'].map(name =>
    read(`ui/${name}.js`).replace(/^import .* from '(?:\.\.\/engine|\.\/terms)\.js'$/gm, '').replace(/^export /gm, ''))
const code = [
    '// Generated with node build.js. Edit ui/ and engine.js.',
    `window.__ModuleLoader__.load({ id: ${JSON.stringify(pkg.name)}, factory(require) {`,
    "'use strict'",
    "const React = require('react')",
    'const { createElement: h, useState, useMemo, useEffect, useRef, useSyncExternalStore } = React',
    `const styles = ${JSON.stringify(read('ui/calendar.css'))}`,
    engine, ...modules, '}})', '',
].join('\n')
new Script(code, { filename: 'client.js' })
writeFileSync(new URL('client.js', import.meta.url), code)
