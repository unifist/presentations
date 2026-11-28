// node template/cli.ts dist | serve [deck]
import { spawn, spawnSync } from 'node:child_process'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build, names, watch } from './lib/build.ts'

type Run = (args: string[]) => number

export function main([command, name = 'sample']: string[], root = '.', run: Run, watching = watch) {
  if (command === 'dist') {
    for (const deck of names(root)) {
      const status = run(['build', build(deck, root), '--out', resolve(root, join('dist', deck))])

      if (status) return status
    }
    return 0
  }

  if (!names(root).includes(name)) throw new Error(`no deck named ${name}`)

  const slides = build(name, root)
  const watcher = watching(name, root)
  const status = run(['--remote', '--port', '3030', slides])

  watcher.close()

  return status
}

/* v8 ignore start */
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)

  if (args[0] === 'serve') {
    // Serving runs alongside the watching, so it can't block
    const run: Run = slidev => {
      spawn('slidev', slidev, { stdio: 'inherit' }).on('exit', status => process.exit(status ?? 0))
      return 0
    }

    main(args, '.', run, (name, root) => ({ ...watch(name, root), close: () => {} }))
  } else {
    process.exit(main(args, '.', slidev => spawnSync('slidev', slidev, { stdio: 'inherit' }).status ?? 1))
  }
}
/* v8 ignore stop */
