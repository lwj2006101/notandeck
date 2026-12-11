import { execFileSync } from 'node:child_process'
import { cp, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const tmpDeployDir = path.join(rootDir, '.tmp-gh-pages-deploy')

function run(cmd, args, cwd = rootDir) {
  const isWinBatch = process.platform === 'win32' && cmd === 'npm'
  const executable = isWinBatch ? 'npm.cmd' : cmd
  execFileSync(executable, args, { cwd, stdio: 'inherit', shell: isWinBatch })
}

async function main() {
  // 1. Rebuild AI assets and Vite dist/
  run('npm', ['run', 'sync:ai'])
  run('npm', ['run', 'build'])

  // 2. Resolve origin remote URL
  const remoteUrl = execFileSync('git', ['remote', 'get-url', 'origin'], {
    cwd: rootDir,
    encoding: 'utf8',
  }).trim()

  if (!remoteUrl) {
    throw new Error('Git remote "origin" is not configured.')
  }

  // 3. Stage dist/ into an isolated temporary git repository on gh-pages branch
  await rm(tmpDeployDir, { recursive: true, force: true })
  await mkdir(tmpDeployDir, { recursive: true })
  await cp(distDir, tmpDeployDir, { recursive: true })

  try {
    run('git', ['init', '-b', 'gh-pages'], tmpDeployDir)
    run('git', ['config', 'user.name', 'Li WenJie'], tmpDeployDir)
    run('git', ['config', 'user.email', 'dvien5162@gmail.com'], tmpDeployDir)
    run('git', ['add', '-A'], tmpDeployDir)
    run(
      'git',
      ['commit', '-m', `deploy: update GitHub Pages (${new Date().toISOString()})`],
      tmpDeployDir
    )
    run('git', ['push', '-f', remoteUrl, 'gh-pages'], tmpDeployDir)
    console.log('Successfully deployed dist/ to gh-pages branch!')
  } finally {
    await rm(tmpDeployDir, { recursive: true, force: true })
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
