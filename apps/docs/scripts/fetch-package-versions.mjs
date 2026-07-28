import { writeFileSync, readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const __filename = fileURLToPath(import.meta.url)
const outDir = resolve(root, 'src/data')

export function getPhase(version, major) {
  const tag = version.split('-')[1]?.split('.')[0]?.toLowerCase() ?? ''
  if (['alpha', 'a'].includes(tag)) return 'alfa'
  if (['beta', 'b'].includes(tag)) return 'beta'
  if (['rc', 'pre', 'next', 'dev'].includes(tag)) return 'rc'
  if (version.includes('-')) return 'beta'
  if (major < 1) return 'beta'
  return 'stable'
}

function prereleaseRank(v) {
  const tag = v.split('-')[1]?.split('.')[0]?.toLowerCase() ?? ''
  if (['alpha', 'a'].includes(tag)) return 0
  if (['beta', 'b'].includes(tag)) return 1
  if (['rc', 'pre', 'next', 'dev'].includes(tag)) return 2
  return 3
}

export function compareVersions(a, b) {
  const pa = a.split('-')[0].split('.').map(Number)
  const pb = b.split('-')[0].split('.').map(Number)
  for (let i = 0; i < 3; i++) {
    if (pa[i] !== pb[i]) return (pa[i] || 0) - (pb[i] || 0)
  }
  return prereleaseRank(a) - prereleaseRank(b)
}

function buildFallback() {
  const pkg = JSON.parse(readFileSync(resolve(root, '../../packages/vue/package.json'), 'utf-8'))
  const version = pkg.version
  const major = parseInt(version.split('.')[0], 10)
  return {
    current: version,
    majors: [{
      major,
      label: `${major}.x.x`,
      latest: version,
      phase: getPhase(version, major),
    }],
  }
}

let cached = null
let cachedAt = 0
const CACHE_TTL = 600_000

export async function fetchPackageVersions({ force } = {}) {
  if (!force && cached && Date.now() - cachedAt < CACHE_TTL) {
    return cached
  }
  try {
    const res = await fetch('https://registry.npmjs.org/@dowar%2Fionic-extra-vue')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()

    const majorMap = new Map()
    for (const v of Object.keys(data.versions)) {
      const major = parseInt(v.split('.')[0], 10)
      if (!majorMap.has(major) || compareVersions(v, majorMap.get(major)) > 0) {
        majorMap.set(major, v)
      }
    }

    const majors = Array.from(majorMap.entries())
      .sort(([a], [b]) => a - b)
      .map(([major, latest]) => ({
        major,
        label: `${major}.x.x`,
        latest,
        phase: getPhase(latest, major),
      }))

    const current = data['dist-tags']?.latest || buildFallback().current
    const result = { current, majors }
    cached = result
    cachedAt = Date.now()
    return result
  } catch {
    return buildFallback()
  }
}

export function writePackageVersions(result) {
  writeFileSync(resolve(outDir, 'package-versions.generated.json'), JSON.stringify(result, null, 2))
  console.log('wrote package-versions.generated.json')
}

if (process.argv[1] === __filename) {
  const result = await fetchPackageVersions()
  writePackageVersions(result)
}
