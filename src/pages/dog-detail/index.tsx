import { useState } from 'react'
import { Text, View } from '@tarojs/components'
import Taro, { useDidShow, useRouter } from '@tarojs/taro'
import AppShell from '../../components/AppShell'
import PageHeader from '../../components/PageHeader'
import { useI18n } from '../../i18n'
import { deletePet, getPet, loadSavedRecipe, type Pet, type SavedRecipe } from '../../services/pets'
import { computeTotals } from '../../utils/nutrition'
import { ingredientMap } from '../../data/ingredients'
import {
  ACTIVITY_FACTORS,
  ACTIVITY_LABEL_KEYS,
  calcDailyKcal,
  calcRer,
  formatAge,
  localizeName,
} from '../../utils/dog'
import { formatNumber, roundTo } from '../../utils/format'
import './index.scss'

function formatSavedAt(timestamp: number): string {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export default function DogDetail() {
  const { t, lang } = useI18n()
  const router = useRouter()
  const petId = router.params?.id || ''
  const [pet, setPet] = useState<Pet | null>(() => (petId ? getPet(petId) ?? null : null))
  const [savedRecipe, setSavedRecipe] = useState<SavedRecipe | null>(null)

  useDidShow(() => {
    if (petId) setPet(getPet(petId) ?? null)
    setSavedRecipe(loadSavedRecipe())
  })

  const goBack = () => {
    Taro.navigateBack({ delta: 1 }).catch(() => {
      Taro.reLaunch({ url: '/pages/dogs/index' })
    })
  }

  const goEdit = () => {
    if (pet) Taro.navigateTo({ url: `/pages/dog-edit/index?id=${pet.id}` })
  }

  const handleDelete = async () => {
    if (!pet) return
    try {
      const res = await Taro.showModal({
        title: t('dogDeleteTitle'),
        content: t('dogDeleteConfirm', { name: pet.name }),
        confirmText: t('commonDelete'),
        cancelText: t('commonCancel'),
        confirmColor: '#E05C5C',
      })
      if (!res.confirm) return
      deletePet(pet.id)
      Taro.showToast({ title: t('dogDeleted'), icon: 'success', duration: 900 })
      setTimeout(goBack, 500)
    } catch {
      // ignore
    }
  }

  if (!pet) {
    return (
      <AppShell>
        <PageHeader title={t('dogDetailTitle')} onBack={goBack} />
        <View className='card empty'>
          <Text className='empty__icon'>🐾</Text>
          <Text className='empty__title'>{t('dogNotFound')}</Text>
          <View className='btn btn--ghost detail-missing-btn' onClick={goBack}>
            {t('commonBack')}
          </View>
        </View>
      </AppShell>
    )
  }

  const dailyKcal = pet.weight > 0 ? roundTo(calcDailyKcal(pet.weight, pet.activity)) : 0
  const rer = pet.weight > 0 ? roundTo(calcRer(pet.weight)) : 0
  const factor = ACTIVITY_FACTORS[pet.activity]

  return (
    <AppShell>
      <PageHeader title={t('dogDetailTitle')} onBack={goBack} />

      <View className='profile'>
        <View className='profile__avatar'>
          <Text>{pet.avatar}</Text>
        </View>
        <Text className='profile__name'>{pet.name}</Text>
        <Text className='profile__breed'>{pet.breed || t('commonNone')}</Text>
        <View className='profile__chips'>
          <Text className='chip'>
            {pet.gender === 'male' ? t('genderMale') : t('genderFemale')}
          </Text>
          <Text className='chip chip--muted'>{formatAge(t, pet.birthDate)}</Text>
          <Text className='chip chip--mint'>
            {pet.weight > 0 ? `${formatNumber(pet.weight)} kg` : t('commonNone')}
          </Text>
        </View>
      </View>

      <View className='section'>
        <Text className='section-title'>{t('dogInfoTitle')}</Text>
        <View className='info-grid'>
          <View className='info-item'>
            <Text className='info-item__label'>{t('dogGender')}</Text>
            <Text className='info-item__value'>
              {pet.gender === 'male' ? t('genderMale') : t('genderFemale')}
            </Text>
          </View>
          <View className='info-item'>
            <Text className='info-item__label'>{t('dogAge')}</Text>
            <Text className='info-item__value'>{formatAge(t, pet.birthDate)}</Text>
          </View>
          <View className='info-item'>
            <Text className='info-item__label'>{t('dogBirthday')}</Text>
            <Text className='info-item__value'>{pet.birthDate || t('commonNone')}</Text>
          </View>
          <View className='info-item'>
            <Text className='info-item__label'>{t('dogWeight')}</Text>
            <Text className='info-item__value'>
              {pet.weight > 0 ? `${formatNumber(pet.weight)} kg` : t('commonNone')}
            </Text>
          </View>
          <View className='info-item'>
            <Text className='info-item__label'>{t('dogActivity')}</Text>
            <Text className='info-item__value'>{t(ACTIVITY_LABEL_KEYS[pet.activity])}</Text>
          </View>
          <View className='info-item'>
            <Text className='info-item__label'>{t('dogNeutered')}</Text>
            <Text className='info-item__value'>
              {pet.neutered ? t('commonYes') : t('commonNo')}
            </Text>
          </View>
        </View>
      </View>

      <View className='section'>
        <Text className='section-title'>{t('dogNutritionTitle')}</Text>
        <View className='nutrition-card'>
          <Text className='nutrition-card__caption'>{t('dogDailyKcal')}</Text>
          <View className='nutrition-card__kcal'>
            <Text className='nutrition-card__kcal-num'>{dailyKcal}</Text>
            <Text className='nutrition-card__kcal-unit'>kcal</Text>
          </View>

          <View className='nutrition-rows'>
            <View className='nutrition-row'>
              <Text className='nutrition-row__label'>{t('dogRer')}</Text>
              <Text className='nutrition-row__value'>{rer} kcal</Text>
            </View>
            <View className='nutrition-row'>
              <Text className='nutrition-row__label'>{t('dogActivityFactor')}</Text>
              <Text className='nutrition-row__value'>× {factor}</Text>
            </View>
          </View>

          <View className='nutrition-divider' />

          <View className='saved-list'>
            <View className='saved-list__head'>
              <Text className='saved-list__title'>{t('dogSavedRecipeTitle')}</Text>
              {savedRecipe ? (
                <Text className='saved-list__date'>
                  {t('dogSavedRecipeAt', { date: formatSavedAt(savedRecipe.savedAt) })}
                </Text>
              ) : null}
            </View>
            {savedRecipe ? (
              <View className='saved-list__rows'>
                {savedRecipe.entries.map((entry) => {
                  const item = ingredientMap[entry.ingredientId]
                  return (
                    <View className='saved-list__row' key={entry.ingredientId}>
                      <Text className='saved-list__name'>
                        {item ? localizeName(item.names, lang) : entry.ingredientId}
                      </Text>
                      <Text className='saved-list__grams'>{roundTo(entry.grams)} g</Text>
                    </View>
                  )
                })}
              </View>
            ) : (
              <Text className='saved-list__empty'>{t('dogSavedRecipeEmpty')}</Text>
            )}
            {savedRecipe ? (
              <Text className='saved-list__meta'>
                {t('dogSavedRecipeDays', { days: savedRecipe.days })} ·{' '}
                {t('homeRecipeSummary', {
                  count: savedRecipe.entries.length,
                  weight: roundTo(computeTotals(savedRecipe.entries).weight),
                  kcal: roundTo(computeTotals(savedRecipe.entries).kcal),

                })}
              </Text>
            ) : null}
          </View>
        </View>
      </View>

      {pet.notes ? (
        <View className='section'>
          <Text className='section-title'>{t('dogNotes')}</Text>
          <View className='card notes-card'>
            <Text className='notes-card__text'>{pet.notes}</Text>
          </View>
        </View>
      ) : null}

      <View className='detail-actions'>
        <View className='btn btn--outline detail-actions__btn' onClick={goEdit}>
          {t('commonEdit')}
        </View>
        <View className='btn btn--danger detail-actions__btn' onClick={handleDelete}>
          {t('commonDelete')}
        </View>
      </View>
    </AppShell>
  )
}
