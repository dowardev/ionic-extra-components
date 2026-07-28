import data from '@/data/package-versions.generated.json'

export type PackagePhase = 'alfa' | 'beta' | 'rc' | 'stable'

export interface Major {
  major: number
  label: string
  latest: string
  phase: PackagePhase
}

export interface PackageStatus {
  current: string
  majors: Major[]
}

const phaseColorMap: Record<PackagePhase, string> = {
  alfa: 'danger',
  beta: 'warning',
  rc: 'success',
  stable: 'primary',
}

const phaseLabelMap: Record<PackagePhase, string> = {
  alfa: 'Alfa',
  beta: 'Beta',
  rc: 'RC',
  stable: 'Stable',
}

export function phaseColor(phase: PackagePhase): string {
  return phaseColorMap[phase] || 'medium'
}

export function phaseLabel(phase: PackagePhase): string {
  return phaseLabelMap[phase] || phase
}

export function usePackageStatus() {
  const status = data as PackageStatus

  if (status.majors.length === 0) {
    console.error('[usePackageStatus] majors está vacío, usando fallback major 0')
    const fallback: Major = { major: 0, label: '0.x.x', latest: '0.0.0', phase: 'alfa' }
    return { status: { ...status, majors: [fallback] }, currentMajor: fallback, isBeta: true }
  }

  const currentMajor: Major = status.majors[status.majors.length - 1]
  const isBeta = status.majors.some((m) => m.phase !== 'stable')

  return { status, currentMajor, isBeta }
}
