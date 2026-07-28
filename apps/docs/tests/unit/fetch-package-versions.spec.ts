import { describe, expect, test } from 'vitest'
import { getPhase, compareVersions } from '../../scripts/fetch-package-versions.mjs'

describe('getPhase', () => {
  test('alpha tagged version returns alfa', () => {
    expect(getPhase('1.0.0-alpha.2', 1)).toBe('alfa')
  })

  test('short alpha tag (a) returns alfa', () => {
    expect(getPhase('0.16.0-a.1', 0)).toBe('alfa')
  })

  test('beta tagged version returns beta', () => {
    expect(getPhase('1.0.0-beta.1', 1)).toBe('beta')
  })

  test('short beta tag (b) returns beta', () => {
    expect(getPhase('1.0.0-b.2', 1)).toBe('beta')
  })

  test('rc tagged version returns rc', () => {
    expect(getPhase('1.0.0-rc.3', 1)).toBe('rc')
  })

  test('dev tagged version returns rc', () => {
    expect(getPhase('3.0.0-dev.1', 3)).toBe('rc')
  })

  test('next tagged version returns rc', () => {
    expect(getPhase('1.0.0-next.0', 1)).toBe('rc')
  })

  test('pre tagged version returns rc', () => {
    expect(getPhase('2.0.0-pre.1', 2)).toBe('rc')
  })

  test('stable version with major >= 1 returns stable', () => {
    expect(getPhase('1.0.0', 1)).toBe('stable')
  })

  test('stable version with major 2 returns stable', () => {
    expect(getPhase('2.5.3', 2)).toBe('stable')
  })

  test('major < 1 with no tag returns beta', () => {
    expect(getPhase('0.15.0', 0)).toBe('beta')
  })

  test('unknown prerelease tag returns beta', () => {
    expect(getPhase('1.0.0-foo.1', 1)).toBe('beta')
  })
})

describe('compareVersions', () => {
  test('equal versions return 0', () => {
    expect(compareVersions('1.0.0', '1.0.0')).toBe(0)
  })

  test('higher patch returns positive', () => {
    expect(compareVersions('1.0.1', '1.0.0')).toBeGreaterThan(0)
  })

  test('lower major returns negative', () => {
    expect(compareVersions('0.9.0', '1.0.0')).toBeLessThan(0)
  })

  test('stable beats rc for same major.minor.patch', () => {
    expect(compareVersions('1.0.0', '1.0.0-rc.3')).toBeGreaterThan(0)
  })

  test('rc beats beta for same major.minor.patch', () => {
    expect(compareVersions('1.0.0-rc.3', '1.0.0-beta.1')).toBeGreaterThan(0)
  })

  test('beta beats alpha for same major.minor.patch', () => {
    expect(compareVersions('1.0.0-beta.1', '1.0.0-alpha.1')).toBeGreaterThan(0)
  })

  test('same rank prereleases are equal (a vs alpha)', () => {
    expect(compareVersions('1.0.0-alpha.1', '1.0.0-a.2')).toBe(0)
  })

  test('same rank rc variants are equal (next vs rc)', () => {
    expect(compareVersions('1.0.0-next.0', '1.0.0-rc.1')).toBe(0)
  })
})