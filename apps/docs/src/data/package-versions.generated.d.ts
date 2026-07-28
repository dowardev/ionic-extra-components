declare const data: {
  current: string
  majors: Array<{
    major: number
    label: string
    latest: string
    phase: 'alfa' | 'beta' | 'rc' | 'stable'
  }>
}
export default data
