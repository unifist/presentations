import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const read = (path: string) => readFileSync(path, 'utf-8')

// A Makefile target's own line and what it runs
const target = (name: string) => read('Makefile').split('\n\n').find(block => new RegExp(`^${name}:`, 'm').test(block))!

test('VERSION', () => {
  const version = read('VERSION').trim()
  const lock = JSON.parse(read('package-lock.json'))

  expect([JSON.parse(read('package.json')).version, lock.version, lock.packages[''].version]).toEqual([version, version, version])

  // The newest entry in the changelog is the version
  const [newest] = read('CHANGELOG.md').match(/^## .*$/m)!

  expect(newest.replace(/\d{4}-\d\d-\d\d$/, 'dated')).toBe(`## [${version}] - dated`)
})

test('Jenkinsfile', () => {
  const stages = read('Jenkinsfile').split(/stage\('/).slice(1).map(stage => ({
    name: stage.split("'")[0],
    runs: [...stage.matchAll(/^\s*(?:sh ')?(make [a-z-]+)'?$/gm)].map(([, command]) => command),
    main: stage.includes("branch 'main'")
  }))

  // One stage for each make command, named for it, and only main tags
  expect(stages).toEqual(['build', 'test', 'lint', 'setup', 'tag'].map(name =>
    ({ name, runs: [`make ${name}`], main: name === 'tag' })))
})

test('Makefile', () => {
  // Setup installs from scratch and reads the sources without writing to them
  expect(target('setup')).toContain('$(INSTALL)')
  expect(target('setup')).toContain('npm ci')
  expect(read('Makefile').match(/^PACKAGE=(?:.*\\\n)*.*$/m)![0].match(/-v [^ ]+/g)!.every(mount => mount.endsWith(':ro'))).toBe(true)

  // Only dist writes into dist
  expect(read('Makefile').match(/^VOLUMES=(?:.*\\\n)*.*$/m)![0]).not.toContain('/dist')
  expect(target('dist')).toContain('$(DIST)')
})
