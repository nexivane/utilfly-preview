import dedent from 'dedent'

export function formatCode(code, json = false) {
  if (json) return JSON.stringify(code, null, 2)
  return dedent`${code}`
}
