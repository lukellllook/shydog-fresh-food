import type { Lang } from '../i18n/types'
import type { Dict } from '../i18n/locales/zh-TW'

export type ActivityLevel = 'low' | 'medium' | 'high'
export type Gender = 'male' | 'female'

export const ACTIVITY_FACTORS: Record<ActivityLevel, number> = {
  low: 1.2,
  medium: 1.6,
  high: 2.0,
}

export const ACTIVITY_OPTIONS: ActivityLevel[] = ['low', 'medium', 'high']

export const ACTIVITY_LABEL_KEYS: Record<ActivityLevel, keyof Dict> = {
  low: 'activityLow',
  medium: 'activityMedium',
  high: 'activityHigh',
}

export function calcRer(weightKg: number): number {
  if (!Number.isFinite(weightKg) || weightKg <= 0) return 0
  return 70 * Math.pow(weightKg, 0.75)
}

export function calcDailyKcal(weightKg: number, activity: ActivityLevel): number {
  return calcRer(weightKg) * ACTIVITY_FACTORS[activity]
}

export interface AgeParts {
  years: number
  months: number
  totalMonths: number
}

export function getAgeParts(birthDate: string): AgeParts | null {
  if (!birthDate) return null
  const birth = new Date(`${birthDate}T00:00:00`)
  if (Number.isNaN(birth.getTime())) return null
  const now = new Date()
  if (birth > now) return null

  let totalMonths = (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth())
  if (now.getDate() < birth.getDate()) totalMonths -= 1
  if (totalMonths < 0) totalMonths = 0

  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    totalMonths,
  }
}

export function formatAge(
  t: (key: keyof Dict, params?: Record<string, string | number>) => string,
  birthDate: string
): string {
  const age = getAgeParts(birthDate)
  if (!age) return '—'
  if (age.totalMonths < 1) return t('dogAgeMonths', { months: 1 })
  if (age.years === 0) return t('dogAgeMonths', { months: age.months })
  if (age.months === 0) return t('dogAgeYears', { years: age.years })
  return t('dogAgeYearsMonths', { years: age.years, months: age.months })
}

export function localizeName(
  names: Record<Lang, string>,
  lang: Lang
): string {
  return names[lang] || names['zh-TW']
}
