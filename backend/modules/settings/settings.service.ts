import { prisma } from '@/backend/db'

type SettingGroup =
  | 'site' | 'smtp' | 'payment' | 'seo'
  | 'analytics' | 'security' | 'notifications' | 'integrations'

export async function getSettings(group: SettingGroup): Promise<Record<string, string>> {
  const rows = await prisma.setting.findMany({ where: { group } })
  return Object.fromEntries(rows.map(r => [r.key, r.value ?? '']))
}

export async function getSetting(group: SettingGroup, key: string): Promise<string | null> {
  const row = await prisma.setting.findUnique({
    where: { group_key: { group, key } },
  })
  return row?.value ?? null
}

export async function setSetting(
  group: SettingGroup,
  key: string,
  value: string,
  opts?: { isSecret?: boolean; updatedById?: bigint }
): Promise<void> {
  await prisma.setting.upsert({
    where: { group_key: { group, key } },
    create: {
      group,
      key,
      value,
      isSecret: opts?.isSecret ?? false,
      updatedById: opts?.updatedById,
    },
    update: {
      value,
      updatedById: opts?.updatedById,
    },
  })
}

export async function setSettings(
  group: SettingGroup,
  values: Record<string, string>,
  opts?: { secretKeys?: string[]; updatedById?: bigint }
): Promise<void> {
  await Promise.all(
    Object.entries(values).map(([key, value]) =>
      setSetting(group, key, value, {
        isSecret: opts?.secretKeys?.includes(key) ?? false,
        updatedById: opts?.updatedById,
      })
    )
  )
}
