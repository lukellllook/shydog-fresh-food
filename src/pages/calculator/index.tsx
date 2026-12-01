import { useEffect, useMemo, useState } from 'react'
import { Input, ScrollView, Text, View } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import AppShell from '../../components/AppShell'
import PageHeader from '../../components/PageHeader'
import { useI18n } from '../../i18n'
import type { Dict } from '../../i18n/locales/zh-TW'
import { ingredientMap, type Ingredient, type IngredientCategory } from '../../data/ingredients'
import { CATEGORY_ICON } from '../../data/categories'
import {
  computeTotals,
  getMetrics,
  type CheckStatus,
  type Metric,
  type MetricKey,
  type MetricUnit,
  type RecipeEntry,
  type StandardId,
} from '../../utils/nutrition'
import { formatNumber, roundTo } from '../../utils/format'
import { calcDailyKcal, localizeName } from '../../utils/dog'
import {
  listPets,
  loadActivePetId,
  loadRecipe,
  loadSavedRecipe,
  saveActivePetId,
  saveRecipe,
  saveSavedRecipe,
  type Pet,
} from '../../services/pets'
import IngredientPicker from './IngredientPicker'
import './index.scss'

const STANDARD_LABEL_KEYS: Record<StandardId, keyof Dict> = {
  fediaf: 'calcStandardFediaf',
  aafco: 'calcStandardAafco',
  nrc: 'calcStandardNrc',
}

const METRIC_LABEL_KEYS: Record<MetricKey, keyof Dict> = {
  proteinDM: 'metricProteinDM',
  fatDM: 'metricFatDM',
  calciumDM: 'metricCalciumDM',
  phosphorusDM: 'metricPhosphorusDM',
  caP: 'metricCaP',
  proteinPerKcal: 'metricProteinKcal',
  fatPerKcal: 'metricFatKcal',
  calciumPerKcal: 'metricCalciumKcal',
  phosphorusPerKcal: 'metricPhosphorusKcal',
}

const STATUS_LABEL_KEYS: Record<CheckStatus, keyof Dict> = {
  ok: 'statusOk',
  low: 'statusLow',
  high: 'statusHigh',
  warn: 'statusWarn',
  na: 'statusNa',
}

const GUIDE_KEYS: (keyof Dict)[] = [
  'calcGuideMeat',
  'calcGuideVeg',
  'calcGuideStarch',
  'calcGuideOrgan',
  'calcGuideEggshell',
  'calcGuideOil',
]

const RATIO_BUCKETS: {
  key: string
  color: string
  textColor: string
  categories: IngredientCategory[]
}[] = [
    { key: 'meat', color: '#ef6a3a', textColor: '#ffffff', categories: ['meat', 'fish', 'egg'] },
    { key: 'vegetable', color: '#7fb069', textColor: '#ffffff', categories: ['vegetable', 'fruit'] },
    { key: 'starch', color: '#e8c07a', textColor: '#6b4a33', categories: ['starch', 'soy'] },
    { key: 'organ', color: '#b9764f', textColor: '#ffffff', categories: ['organ'] },
    { key: 'calcium', color: '#cdb7a7', textColor: '#6b4a33', categories: ['supplement'] },
    { key: 'oil', color: '#a3a35a', textColor: '#ffffff', categories: ['oil', 'seed'] },
  ]

type Translate = (key: keyof Dict, params?: Record<string, string | number>) => string

function unitLabel(t: Translate, unit: MetricUnit): string {
  if (unit === 'dm') return t('unitDM')
  if (unit === 'perKcal') return t('unitPerKcal')
  return ''
}

function targetLabel(t: Translate, metric: Metric): string {
  const suffix = metric.unit === 'ratio' ? '' : ` ${unitLabel(t, metric.unit)}`
  let base = ''
  switch (metric.targetType) {
    case 'range':
      base = t('targetRange', {
        min: formatNumber(metric.min, 2),
        max: formatNumber(metric.max, 2),
      })
      break
    case 'minRec':
      base = t('targetMinRec', {
        min: formatNumber(metric.min, 2),
        rec: formatNumber(metric.rec, 2),
      })
      break
    case 'fediafFat':
      base = t('targetFatFediaf', {
        min: formatNumber(metric.min, 2),
        warn: formatNumber(metric.warnAbove, 2),
      })
      break
    default:
      base = t('targetMin', { min: formatNumber(metric.min, 2) })
  }
  return `${base}${suffix}`
}

function metricValue(metric: Metric): string {
  if (metric.value === null) return '—'
  return formatNumber(metric.value, metric.unit === 'ratio' ? 2 : 1)
}

export default function Calculator() {
  const { t, lang } = useI18n()
  const [entries, setEntries] = useState<RecipeEntry[]>(() => loadRecipe())
  const [pickerOpen, setPickerOpen] = useState(false)
  const [standard, setStandard] = useState<StandardId>('fediaf')
  const [pets, setPets] = useState<Pet[]>(() => listPets())
  const [selectedPetId, setSelectedPetId] = useState<string>(() => loadActivePetId())
  const [cookedWeight, setCookedWeight] = useState(0)
  const [days, setDays] = useState(1)
  const [savedAt, setSavedAt] = useState(() => loadSavedRecipe()?.savedAt ?? 0)

  useDidShow(() => {
    const nextPets = listPets()
    setPets(nextPets)
    setSelectedPetId((current) => {
      if (current && nextPets.some((pet) => pet.id === current)) return current
      return nextPets[0]?.id || ''
    })
  })

  useEffect(() => {
    saveRecipe(entries)
  }, [entries])

  const totals = useMemo(() => computeTotals(entries), [entries])
  const metrics = useMemo(() => getMetrics(standard, totals), [standard, totals])
  const okCount = metrics.filter((metric) => metric.status === 'ok').length

  const ratioParts = useMemo(() => {
    const totalGrams = entries.reduce((sum, entry) => sum + entry.grams, 0)
    if (!totalGrams) return []
    return RATIO_BUCKETS.map((bucket) => {
      const grams = entries.reduce((sum, entry) => {
        const item = ingredientMap[entry.ingredientId]
        return item && bucket.categories.includes(item.category) ? sum + entry.grams : sum
      }, 0)
      return { key: bucket.key, color: bucket.color, textColor: bucket.textColor, percent: (grams / totalGrams) * 100 }
    }).filter((part) => part.percent > 0)
  }, [entries])

  const selectedPet = pets.find((pet) => pet.id === selectedPetId) || pets[0]
  const forbiddenIds = selectedPet?.forbiddenIngredientIds ?? []
  const forbiddenEntries = entries.filter((entry) => forbiddenIds.includes(entry.ingredientId))
  const forbiddenNames = forbiddenEntries
    .map((entry) => {
      const item = ingredientMap[entry.ingredientId]
      return item ? localizeName(item.names, lang) : ''
    })
    .filter(Boolean)
    .join(' · ')

  const dailyKcal =
    selectedPet && selectedPet.weight > 0
      ? roundTo(calcDailyKcal(selectedPet.weight, selectedPet.activity))
      : null
  const targetKcal = dailyKcal !== null && days > 0 ? dailyKcal * days : null
  const density = cookedWeight > 0 && totals.kcal > 0 ? totals.kcal / cookedWeight : null
  const serveGrams =
    density !== null && density > 0 && dailyKcal !== null ? Math.round(dailyKcal / density) : null
  const diffRatio = targetKcal && targetKcal > 0 ? totals.kcal / targetKcal - 1 : null
  const barRatio = targetKcal && targetKcal > 0 ? totals.kcal / targetKcal : 0
  const compareTone =
    diffRatio === null ? 'na' : Math.abs(diffRatio) <= 0.1 ? 'ok' : diffRatio > 0 ? 'high' : 'low'
  const compareLabel =
    compareTone === 'ok'
      ? t('calcCompareOk')
      : compareTone === 'high'
        ? t('calcCompareHigh')
        : t('calcCompareLow')
  const diffText =
    diffRatio === null || diffRatio === undefined
      ? '—'
      : `${diffRatio > 0 ? '+' : ''}${roundTo(diffRatio * 100)}%`

  const selectPet = (id: string) => {
    setSelectedPetId(id)
    saveActivePetId(id)
  }

  const goAddDog = () => Taro.navigateTo({ url: '/pages/dog-edit/index' })

  const updateCookedWeight = (value: string) => {
    const parsed = Number.parseFloat(value)
    setCookedWeight(Number.isFinite(parsed) && parsed > 0 ? parsed : 0)
  }

  const updateDays = (value: string) => {
    const parsed = Number.parseFloat(value)
    setDays(Number.isFinite(parsed) && parsed > 0 ? parsed : 0)
  }

  const saveIngredientList = () => {
    const saved = saveSavedRecipe(entries)
    if (!saved) {
      Taro.showToast({ title: t('calcEmptyRecipe'), icon: 'none' })
      return
    }
    setSavedAt(saved.savedAt)
    Taro.showToast({ title: t('calcSaveListDone'), icon: 'success', duration: 1200 })
  }

  const updateGrams = (ingredientId: string, value: string) => {
    const parsed = Number.parseFloat(value)
    const grams = Number.isFinite(parsed) && parsed > 0 ? parsed : 0
    setEntries((prev) =>
      prev.map((entry) => (entry.ingredientId === ingredientId ? { ...entry, grams } : entry))
    )
  }

  const removeEntry = (ingredientId: string) => {
    setEntries((prev) => prev.filter((entry) => entry.ingredientId !== ingredientId))
  }

  const addIngredient = (item: Ingredient) => {
    setEntries((prev) => {
      const exists = prev.some((entry) => entry.ingredientId === item.id)
      if (exists) {
        return prev.map((entry) =>
          entry.ingredientId === item.id ? { ...entry, grams: entry.grams + 100 } : entry
        )
      }
      return [...prev, { ingredientId: item.id, grams: 100 }]
    })
    Taro.showToast({
      title: t('calcPickerAdded', { name: localizeName(item.names, lang) }),
      icon: 'none',
      duration: 1200,
    })
  }

  const macros = [
    { label: t('metricProteinKcal'), value: `${formatNumber(totals.protein)} g` },
    { label: t('metricFatKcal'), value: `${formatNumber(totals.fat)} g` },
    { label: t('macroCarbs'), value: `${formatNumber(totals.carbs)} g` },
    { label: t('macroFiber'), value: `${formatNumber(totals.fiber)} g` },
    { label: t('metricCalciumKcal'), value: `${formatNumber(totals.calcium, 0)} mg` },
    { label: t('metricPhosphorusKcal'), value: `${formatNumber(totals.phosphorus, 0)} mg` },
  ]

  return (
    <AppShell active='calc'>
      <PageHeader
        eyebrow={t('appName')}
        title={t('calcTitle')}
        subtitle={t('calcSubtitle')}
      />

      <View className='dog-pick'>
        <View className='dog-pick__head'>
          <Text className='dog-pick__title'>{t('calcDogTitle')}</Text>
          {pets.length ? <Text className='dog-pick__hint'>{t('calcDogHint')}</Text> : null}
        </View>
        {pets.length ? (
          <ScrollView scrollX enableFlex className='dog-pick__list'>
            {pets.map((pet) => (
              <View
                key={pet.id}
                className={`dog-pick__item ${pet.id === selectedPet?.id ? 'dog-pick__item--active' : ''}`}
                onClick={() => selectPet(pet.id)}
              >
                <Text className='dog-pick__avatar'>{pet.avatar}</Text>
                <View className='dog-pick__body'>
                  <Text className='dog-pick__name'>{pet.name}</Text>
                  <Text className='dog-pick__meta'>
                    {pet.weight > 0 ? `${formatNumber(pet.weight)} kg` : t('commonNone')} ·{' '}
                    {pet.weight > 0
                      ? t('calcPetDailyKcal', {
                          value: roundTo(calcDailyKcal(pet.weight, pet.activity)),
                        })
                      : '—'}
                  </Text>
                </View>
              </View>
            ))}
            <View className='dog-pick__add' onClick={goAddDog}>
              <Text className='dog-pick__add-plus'>＋</Text>
              <Text className='dog-pick__add-label'>{t('calcDogAdd')}</Text>
            </View>
          </ScrollView>
        ) : (
          <View className='dog-pick__empty' onClick={goAddDog}>
            <Text className='dog-pick__empty-icon'>🐶</Text>
            <View className='dog-pick__empty-body'>
              <Text className='dog-pick__empty-title'>{t('calcDogEmpty')}</Text>
              <Text className='dog-pick__empty-link'>{t('calcDogAdd')} ›</Text>
            </View>
          </View>
        )}
      </View>

      <View className='calc-summary'>
        <View className='calc-summary__top'>
          <View>
            <Text className='calc-summary__weight-label'>{t('calcTotalWeight')}</Text>
            <View className='calc-summary__weight-line'>
              <Text className='calc-summary__weight-num'>{roundTo(totals.weight)}</Text>
              <Text className='calc-summary__weight-unit'>g</Text>
            </View>
          </View>
        </View>
        <View className='macro-grid'>
          {macros.map((macro) => (
            <View className='macro' key={macro.label}>
              <Text className='macro__value'>{macro.value}</Text>
              <Text className='macro__label'>{macro.label}</Text>
            </View>
          ))}
        </View>

        {dailyKcal !== null ? (
          <View className='days'>
            <Text className='days__label'>{t('calcDaysLabel')}</Text>
            <View className='days__field'>
              <Input
                className='cooked__input'
                type='digit'
                value={days > 0 ? String(days) : ''}
                placeholder={t('calcDaysPlaceholder')}
                placeholderClass='cooked__placeholder'
                onInput={(event) => updateDays(event.detail.value)}
              />
              <Text className='cooked__unit'>{t('calcDayUnit')}</Text>
            </View>
          </View>
        ) : null}

        {selectedPet && targetKcal !== null ? (
          <View className={`dog-compare dog-compare--${compareTone}`}>
            <View className='dog-compare__stats'>
              <View className='dog-compare__item'>
                <Text className='dog-compare__label'>
                  {days === 1 ? t('calcDogNeed') : t('calcDogNeedDays', { days })}
                </Text>
                <Text className='dog-compare__num'>{targetKcal} kcal</Text>
              </View>
              <View className='dog-compare__item'>
                <Text className='dog-compare__label'>{t('calcTotalKcal')}</Text>
                <Text className='dog-compare__num'>{roundTo(totals.kcal)} kcal</Text>
              </View>
              <Text className='dog-compare__status'>
                {compareLabel} · {diffText}
              </Text>
            </View>
            <View className='dog-compare__track'>
              <View
                className='dog-compare__fill'
                style={{
                  width: `${Math.min(Math.max((barRatio * 100) / 1.5, 2), 100)}%`,
                }}
              />
              <View className='dog-compare__marker' />
            </View>
          </View>
        ) : null}

        <View className='cooked'>
          <View className='cooked__head'>
            <Text className='cooked__title'>{t('calcCookedTitle')}</Text>
            <View className='cooked__field'>
              <Text className='cooked__label'>{t('calcCookedWeight')}</Text>
              <Input
                className='cooked__input'
                type='digit'
                value={cookedWeight > 0 ? String(cookedWeight) : ''}
                placeholder={t('calcCookedPlaceholder')}
                placeholderClass='cooked__placeholder'
                onInput={(event) => updateCookedWeight(event.detail.value)}
              />
              <Text className='cooked__unit'>g</Text>
            </View>
          </View>
          <View className='cooked__stats'>
            <View className='cooked__stat'>
              <Text className='cooked__stat-value'>
                {density !== null ? formatNumber(density, 2) : '—'}
              </Text>
              <Text className='cooked__stat-label'>kcal/g · {t('calcDensity')}</Text>
            </View>
            <View className='cooked__stat'>
              <Text
                className={`cooked__stat-value ${serveGrams === null ? 'cooked__stat-value--muted' : ''}`}
              >
                {serveGrams !== null ? `${serveGrams} g` : '—'}
              </Text>
              <Text className='cooked__stat-label'>
                {dailyKcal === null ? t('calcPickDogFirst') : t('calcServe')}
              </Text>
            </View>
          </View>
          <Text className='cooked__formula'>{t('calcCookedNote')}</Text>
        </View>
      </View>

      {forbiddenEntries.length ? (
        <View className='forbidden-warn'>
          <Text className='forbidden-warn__title'>⚠️ {t('calcForbiddenTitle')}</Text>
          <Text className='forbidden-warn__desc'>
            {t('calcForbiddenDesc', { names: forbiddenNames })}
          </Text>
        </View>
      ) : null}

      <View className='ratio-card'>
        <View className='ratio-card__head'>
          <Text className='ratio-card__title'>💡 {t('calcGuidelinesTitle')}</Text>
        </View>
        {ratioParts.length ? (
          <View className='ratio-bar'>
            {ratioParts.map((part) => (
              <View
                className='ratio-bar__seg'
                key={part.key}
                style={{ width: `${part.percent}%`, backgroundColor: part.color }}
              >
                {part.percent >= 8 ? (
                  <Text className='ratio-bar__seg-text' style={{ color: part.textColor }}>
                    {Math.round(part.percent)}%
                  </Text>
                ) : null}
              </View>
            ))}
          </View>
        ) : (
          <View className='ratio-bar ratio-bar--empty'>
            <Text className='ratio-bar__empty-text'>{t('ratioEmpty')}</Text>
          </View>
        )}
        <View className='ratio-legend'>
          {GUIDE_KEYS.map((key, index) => (
            <View className='ratio-legend__item' key={key}>
              <View
                className='ratio-legend__dot'
                style={{ backgroundColor: RATIO_BUCKETS[index].color }}
              />
              <Text className='ratio-legend__text'>{t(key)}</Text>
            </View>
          ))}
        </View>
        <Text className='ratio-card__note'>{t('calcGuideNote')}</Text>
      </View>

      <View className='section'>
        <View className='section-head'>
          <View>
            <Text className='section-title'>{t('calcIngredients')}</Text>
            <Text className='section-sub'>
              {t('calcIngredientCount', { count: entries.length })}
            </Text>
          </View>
          <View className='add-inline' onClick={() => setPickerOpen(true)}>
            <Text className='add-inline__plus'>＋</Text>
            <Text>{t('calcAddIngredient')}</Text>
          </View>
        </View>

        {entries.length ? (
          <View className='ingredient-list'>
            {entries.map((entry) => {
              const item = ingredientMap[entry.ingredientId]
              if (!item) return null
              return (
                <View className='ing-row' key={entry.ingredientId}>
                  <View className='ing-row__icon'>
                    <Text>{CATEGORY_ICON[item.category]}</Text>
                  </View>
                  <View className='ing-row__main'>
                    <Text className='ing-row__name'>{localizeName(item.names, lang)}</Text>
                    <Text className='ing-row__sub'>
                      {roundTo((item.kcal * entry.grams) / 100)} kcal · {item.kcal} kcal/100g
                    </Text>
                    {forbiddenIds.includes(entry.ingredientId) ? (
                      <Text className='ing-row__forbidden'>{t('calcForbiddenTag')}</Text>
                    ) : null}
                  </View>
                  <View className='ing-row__amount'>
                    <View className='ing-row__field'>
                      <Input
                        className='input input--small ing-row__input'
                        type='digit'
                        value={entry.grams > 0 ? String(entry.grams) : ''}
                        placeholder={t('calcWeightPlaceholder')}
                        placeholderClass='ing-row__placeholder'
                        onInput={(event) => updateGrams(entry.ingredientId, event.detail.value)}
                      />
                    </View>
                    <Text className='ing-row__unit'>g</Text>
                  </View>
                  <View
                    className='ing-row__remove'
                    onClick={() => removeEntry(entry.ingredientId)}
                  >
                    <Text>✕</Text>
                  </View>
                </View>
              )
            })}
          </View>
        ) : (
          <View className='card empty'>
            <Text className='empty__icon'>🥣</Text>
            <Text className='empty__title'>{t('calcEmptyRecipe')}</Text>
            <Text className='empty__desc'>{t('calcEmptyRecipeHint')}</Text>
          </View>
        )}

        <View className='btn btn--ghost btn--block add-more' onClick={() => setPickerOpen(true)}>
          ＋ {t('calcAddIngredient')}
        </View>
      </View>

      <View className='section'>
        <View className='section-head'>
          <View>
            <Text className='section-title'>{t('calcChecksTitle')}</Text>
            <Text className='section-sub'>{t('calcChecksHint')}</Text>
          </View>
          <Text className='check-score'>
            {t('calcResultSummary', { ok: okCount, total: metrics.length })}
          </Text>
        </View>

        <View className='std-tabs'>
          {(['fediaf', 'aafco', 'nrc'] as StandardId[]).map((item) => (
            <View
              key={item}
              className={`std-tab ${standard === item ? 'std-tab--active' : ''}`}
              onClick={() => setStandard(item)}
            >
              {t(STANDARD_LABEL_KEYS[item])}
            </View>
          ))}
        </View>

        <View className='card check-card'>
          {totals.weight > 0 ? (
            metrics.map((metric) => (
              <View className='check-row' key={metric.key}>
                <View className='check-row__main'>
                  <Text className='check-row__label'>{t(METRIC_LABEL_KEYS[metric.key])}</Text>
                  <Text className='check-row__target'>{targetLabel(t, metric)}</Text>
                </View>
                <View className='check-row__value'>
                  <Text className='check-row__num'>{metricValue(metric)}</Text>
                  {metric.unit !== 'ratio' ? (
                    <Text className='check-row__unit'>{unitLabel(t, metric.unit)}</Text>
                  ) : null}
                </View>
                <Text className={`badge badge--${metric.status}`}>
                  {t(STATUS_LABEL_KEYS[metric.status])}
                </Text>
              </View>
            ))
          ) : (
            <Text className='check-empty'>{t('calcNoRecipeForCheck')}</Text>
          )}
        </View>
      </View>

      {selectedPet ? (
        <View className='btn btn--primary btn--block save-list-btn' onClick={saveIngredientList}>
          {savedAt > 0 ? t('calcSaveListUpdate') : t('calcSaveList')}
        </View>
      ) : null}

      <IngredientPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onPick={addIngredient}
        disabledIds={forbiddenIds}
        selectedIds={entries.map((entry) => entry.ingredientId)}
      />
    </AppShell>
  )
}
