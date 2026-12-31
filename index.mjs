import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export const name = 'dora-cli-game-development'
export const inject = ['skills']

export function apply(ctx) {
  const root = new URL('./skills/dora-cli-game-development/', import.meta.url)
  const path = fileURLToPath(new URL('SKILL.md', root))
  const source = readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
  const end = source.indexOf('\n---\n')
  const description = source.slice(0, end).match(/^description: (.+)$/m)?.[1]
  if (end < 0 || !description) throw new Error('缺少 Dora 技能描述')
  const skill = {
    name, description, path, provider: name, source: 'bundled',
    invocation: { modelInvocable: true, userInvocable: true },
    resourceBase: { kind: 'directory', path: fileURLToPath(root) }
  }
  ctx.skills.registerProvider(() => ({
    name,
    list: async () => [{ ...skill, rank: 600, locator: name }],
    get: async candidate => candidate.locator === name
      ? { ...skill, content: source.slice(end + 5).trim() } : undefined
  }))
}
