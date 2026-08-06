export function formatType(params: { type: string }): string {
  const { type } = params
  return type.replace(/\|/g, ' \\| ')
}
