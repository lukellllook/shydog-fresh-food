import { ingredientMap } from '../data/ingredients'
import { AAFCO_STANDARD, FEDIAF_STANDARD, NRC_STANDARD } from '../data/standards'

export interface RecipeEntry {
  ingredientId: string
  grams: number
}

export interface Totals {
  weight: number
  kcal: number
  protein: number
  fat: number
  carbs: number
  fiber: number
  water: number
  calcium: number
  phosphorus: number
  dryMatter: number
  proteinDM: number | null
  fatDM: number | null
  calciumDM: number | null
  phosphorusDM: number | null
  caPRatio: number | null
  proteinPerKcal: number | null
  fatPerKcal: number | null
  calciumPerKcal: number | null
  phosphorusPerKcal: number | null
}

export type StandardId = 'fediaf' | 'aafco' | 'nrc'

export type MetricKey =
  | 'proteinDM'
  | 'fatDM'
  | 'calciumDM'
  | 'phosphorusDM'
  | 'caP'
  | 'proteinPerKcal'
  | 'fatPerKcal'
  | 'calciumPerKcal'
  | 'phosphorusPerKcal'

export type MetricUnit = 'dm' | 'perKcal' | 'ratio'
export type CheckStatus = 'ok' | 'low' | 'high' | 'warn' | 'na'
export type TargetType = 'min' | 'range' | 'minRec' | 'fediafFat'

export interface Metric {
  key: MetricKey
  value: number | null
  unit: MetricUnit
  status: CheckStatus
  targetType: TargetType
  min?: number
  max?: number
  rec?: number
  warnAbove?: number
}

const emptyTotals: Totals = {
  weight: 0,
  kcal: 0,
  protein: 0,
  fat: 0,
  carbs: 0,
  fiber: 0,
  water: 0,
  calcium: 0,
  phosphorus: 0,
  dryMatter: 0,
  proteinDM: null,
  fatDM: null,
  calciumDM: null,
  phosphorusDM: null,
  caPRatio: null,
  proteinPerKcal: null,
  fatPerKcal: null,
  calciumPerKcal: null,
  phosphorusPerKcal: null,
}

export function computeTotals(entries: RecipeEntry[]): Totals {
  const sums = { ...emptyTotals }

  entries.forEach(({ ingredientId, grams }) => {
    const item = ingredientMap[ingredientId]
    if (!item || !Number.isFinite(grams) || grams < 0) return
    const factor = grams / 100
    sums.weight += grams
    sums.kcal += item.kcal * factor
    sums.protein += item.protein * factor
    sums.fat += item.fat * factor
    sums.carbs += item.carbs * factor
    sums.fiber += item.fiber * factor
    sums.water += item.water * factor
    sums.calcium += item.calcium * factor
    sums.phosphorus += item.phosphorus * factor
  })

  const dryMatter = Math.max(sums.weight - sums.water, 0)
  const ratio = sums.phosphorus > 0 ? sums.calcium / sums.phosphorus : null

  return {
    ...sums,
    dryMatter,
    proteinDM: dryMatter > 0 ? (sums.protein / dryMatter) * 100 : null,
    fatDM: dryMatter > 0 ? (sums.fat / dryMatter) * 100 : null,
    calciumDM: dryMatter > 0 ? (sums.calcium / 1000 / dryMatter) * 100 : null,
    phosphorusDM: dryMatter > 0 ? (sums.phosphorus / 1000 / dryMatter) * 100 : null,
    caPRatio: ratio,
    proteinPerKcal: sums.kcal > 0 ? (sums.protein / sums.kcal) * 1000 : null,
    fatPerKcal: sums.kcal > 0 ? (sums.fat / sums.kcal) * 1000 : null,
    calciumPerKcal: sums.kcal > 0 ? (sums.calcium / 1000 / sums.kcal) * 1000 : null,
    phosphorusPerKcal: sums.kcal > 0 ? (sums.phosphorus / 1000 / sums.kcal) * 1000 : null,
  }
}

function judge(
  value: number | null,
  options: { min?: number; max?: number; rec?: number; warnAbove?: number }
): CheckStatus {
  if (value === null || !Number.isFinite(value)) return 'na'
  const { min, max, rec, warnAbove } = options
  if (min !== undefined && value < min) return 'low'
  if (max !== undefined && value > max) return 'high'
  if (warnAbove !== undefined && value > warnAbove) return 'warn'
  if (rec !== undefined && value < rec) return 'warn'
  return 'ok'
}

export function getMetrics(standard: StandardId, totals: Totals): Metric[] {
  if (standard === 'fediaf') {
    const s = FEDIAF_STANDARD
    return [
      {
        key: 'proteinPerKcal',
        value: totals.proteinPerKcal,
        unit: 'perKcal',
        status: judge(totals.proteinPerKcal, { min: s.proteinMinPerKcal }),
        targetType: 'min',
        min: s.proteinMinPerKcal,
      },
      {
        key: 'fatPerKcal',
        value: totals.fatPerKcal,
        unit: 'perKcal',
        status: judge(totals.fatPerKcal, { min: s.fatMinPerKcal, warnAbove: s.fatWarnPerKcal }),
        targetType: 'fediafFat',
        min: s.fatMinPerKcal,
        warnAbove: s.fatWarnPerKcal,
      },
      {
        key: 'caP',
        value: totals.caPRatio,
        unit: 'ratio',
        status: judge(totals.caPRatio, { min: s.caPMin, max: s.caPMax }),
        targetType: 'range',
        min: s.caPMin,
        max: s.caPMax,
      },
    ]
  }

  if (standard === 'aafco') {
    const s = AAFCO_STANDARD
    return [
      {
        key: 'proteinDM',
        value: totals.proteinDM,
        unit: 'dm',
        status: judge(totals.proteinDM, { min: s.proteinDMMin }),
        targetType: 'min',
        min: s.proteinDMMin,
      },
      {
        key: 'fatDM',
        value: totals.fatDM,
        unit: 'dm',
        status: judge(totals.fatDM, { min: s.fatDMMin }),
        targetType: 'min',
        min: s.fatDMMin,
      },
      {
        key: 'calciumDM',
        value: totals.calciumDM,
        unit: 'dm',
        status: judge(totals.calciumDM, { min: s.calciumDMMin, max: s.calciumDMMax }),
        targetType: 'range',
        min: s.calciumDMMin,
        max: s.calciumDMMax,
      },
      {
        key: 'phosphorusDM',
        value: totals.phosphorusDM,
        unit: 'dm',
        status: judge(totals.phosphorusDM, { min: s.phosphorusDMMin, max: s.phosphorusDMMax }),
        targetType: 'range',
        min: s.phosphorusDMMin,
        max: s.phosphorusDMMax,
      },
      {
        key: 'caP',
        value: totals.caPRatio,
        unit: 'ratio',
        status: judge(totals.caPRatio, { min: s.caPMin, max: s.caPMax }),
        targetType: 'range',
        min: s.caPMin,
        max: s.caPMax,
      },
      {
        key: 'proteinPerKcal',
        value: totals.proteinPerKcal,
        unit: 'perKcal',
        status: judge(totals.proteinPerKcal, { min: s.proteinMinPerKcal }),
        targetType: 'min',
        min: s.proteinMinPerKcal,
      },
      {
        key: 'calciumPerKcal',
        value: totals.calciumPerKcal,
        unit: 'perKcal',
        status: judge(totals.calciumPerKcal, { min: s.calciumMinPerKcal }),
        targetType: 'min',
        min: s.calciumMinPerKcal,
      },
      {
        key: 'phosphorusPerKcal',
        value: totals.phosphorusPerKcal,
        unit: 'perKcal',
        status: judge(totals.phosphorusPerKcal, { min: s.phosphorusMinPerKcal }),
        targetType: 'min',
        min: s.phosphorusMinPerKcal,
      },
    ]
  }

  const s = NRC_STANDARD
  return [
    {
      key: 'proteinPerKcal',
      value: totals.proteinPerKcal,
      unit: 'perKcal',
      status: judge(totals.proteinPerKcal, { min: s.proteinMinPerKcal, rec: s.proteinRecPerKcal }),
      targetType: 'minRec',
      min: s.proteinMinPerKcal,
      rec: s.proteinRecPerKcal,
    },
    {
      key: 'fatPerKcal',
      value: totals.fatPerKcal,
      unit: 'perKcal',
      status: judge(totals.fatPerKcal, { min: s.fatMinPerKcal, max: s.fatMaxPerKcal }),
      targetType: 'range',
      min: s.fatMinPerKcal,
      max: s.fatMaxPerKcal,
    },
    {
      key: 'calciumPerKcal',
      value: totals.calciumPerKcal,
      unit: 'perKcal',
      status: judge(totals.calciumPerKcal, { min: s.calciumMinPerKcal, rec: s.calciumRecPerKcal }),
      targetType: 'minRec',
      min: s.calciumMinPerKcal,
      rec: s.calciumRecPerKcal,
    },
    {
      key: 'phosphorusPerKcal',
      value: totals.phosphorusPerKcal,
      unit: 'perKcal',
      status: judge(totals.phosphorusPerKcal, {
        min: s.phosphorusMinPerKcal,
        rec: s.phosphorusRecPerKcal,
      }),
      targetType: 'minRec',
      min: s.phosphorusMinPerKcal,
      rec: s.phosphorusRecPerKcal,
    },
    {
      key: 'caP',
      value: totals.caPRatio,
      unit: 'ratio',
      status: judge(totals.caPRatio, { min: s.caPMin, max: s.caPMax }),
      targetType: 'range',
      min: s.caPMin,
      max: s.caPMax,
    },
  ]
}
