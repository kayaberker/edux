'use server'
import { auth } from '@/backend/auth'
import { setSettings } from '@/backend/modules/settings/settings.service'
import { revalidatePath } from 'next/cache'

async function getAdminId(): Promise<bigint | undefined> {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') throw new Error('Yetkisiz')
  return BigInt(session.user.id)
}

function formDataToRecord(formData: FormData): Record<string, string> {
  const values: Record<string, string> = {}
  for (const [key, val] of formData.entries()) {
    if (typeof val === 'string') values[key] = val
  }
  return values
}

export async function saveSiteSettings(_: unknown, formData: FormData) {
  const updatedById = await getAdminId()
  await setSettings('site', formDataToRecord(formData), { updatedById })
  revalidatePath('/admin/settings')
  return { ok: true }
}

export async function saveSmtpSettings(_: unknown, formData: FormData) {
  const updatedById = await getAdminId()
  await setSettings('smtp', formDataToRecord(formData), {
    secretKeys: ['pass'],
    updatedById,
  })
  revalidatePath('/admin/settings')
  return { ok: true }
}

export async function savePaymentSettings(_: unknown, formData: FormData) {
  const updatedById = await getAdminId()
  await setSettings('payment', formDataToRecord(formData), { updatedById })
  revalidatePath('/admin/settings')
  return { ok: true }
}

export async function saveSeoSettings(_: unknown, formData: FormData) {
  const updatedById = await getAdminId()
  await setSettings('seo', formDataToRecord(formData), { updatedById })
  revalidatePath('/admin/settings')
  return { ok: true }
}

export async function saveAnalyticsSettings(_: unknown, formData: FormData) {
  const updatedById = await getAdminId()
  await setSettings('analytics', formDataToRecord(formData), { updatedById })
  revalidatePath('/admin/settings')
  return { ok: true }
}

export async function saveSecuritySettings(_: unknown, formData: FormData) {
  const updatedById = await getAdminId()
  await setSettings('security', formDataToRecord(formData), { updatedById })
  revalidatePath('/admin/settings')
  return { ok: true }
}

export async function saveNotificationSettings(_: unknown, formData: FormData) {
  const updatedById = await getAdminId()
  await setSettings('notifications', formDataToRecord(formData), { updatedById })
  revalidatePath('/admin/settings')
  return { ok: true }
}

export async function saveIntegrationsSettings(_: unknown, formData: FormData) {
  const updatedById = await getAdminId()
  await setSettings('integrations', formDataToRecord(formData), {
    secretKeys: ['openai_api_key', 'webhook_secret'],
    updatedById,
  })
  revalidatePath('/admin/settings')
  return { ok: true }
}
