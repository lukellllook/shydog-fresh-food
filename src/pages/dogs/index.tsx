import { useState } from 'react'
import { Text, View } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import AppShell from '../../components/AppShell'
import PageHeader from '../../components/PageHeader'
import { useI18n } from '../../i18n'
import { listPets, type Pet } from '../../services/pets'
import {
  ACTIVITY_LABEL_KEYS,
  calcDailyKcal,
  formatAge,
} from '../../utils/dog'
import { formatNumber, roundTo } from '../../utils/format'
import './index.scss'

export default function Dogs() {
  const { t } = useI18n()
  const [pets, setPets] = useState<Pet[]>([])

  useDidShow(() => {
    setPets(listPets())
  })

  const goAdd = () => Taro.navigateTo({ url: '/pages/dog-edit/index' })
  const goDetail = (id: string) =>
    Taro.navigateTo({ url: `/pages/dog-detail/index?id=${id}` })

  return (
    <AppShell active='dogs'>
      <PageHeader
        eyebrow={t('appName')}
        title={t('dogsTitle')}
        subtitle={t('dogsSubtitle')}
        right={
          <View className='add-inline' onClick={goAdd}>
            <Text className='add-inline__plus'>＋</Text>
            <Text>{t('dogsAdd')}</Text>
          </View>
        }
      />

      {pets.length ? (
        <View className='dog-list'>
          {pets.map((pet) => (
            <View className='dog-card' key={pet.id} onClick={() => goDetail(pet.id)}>
              <View className='dog-card__avatar'>
                <Text>{pet.avatar}</Text>
              </View>
              <View className='dog-card__body'>
                <View className='dog-card__name-row'>
                  <Text className='dog-card__name'>{pet.name}</Text>
                  <Text className='dog-card__gender'>
                    {pet.gender === 'male' ? '♂' : '♀'}
                  </Text>
                </View>
                <Text className='dog-card__breed'>{pet.breed || t('commonNone')}</Text>
                <View className='dog-card__chips'>
                  <Text className='chip chip--muted'>{formatAge(t, pet.birthDate)}</Text>
                  <Text className='chip chip--muted'>
                    {pet.weight > 0 ? `${formatNumber(pet.weight)} kg` : t('commonNone')}
                  </Text>
                  <Text className='chip chip--mint'>{t(ACTIVITY_LABEL_KEYS[pet.activity])}</Text>
                </View>
              </View>
              <View className='dog-card__kcal'>
                <Text className='dog-card__kcal-num'>
                  {pet.weight > 0 ? roundTo(calcDailyKcal(pet.weight, pet.activity)) : '—'}
                </Text>
                <Text className='dog-card__kcal-unit'>kcal</Text>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View className='card empty dog-empty'>
          <Text className='empty__icon'>🐶</Text>
          <Text className='empty__title'>{t('dogsEmptyTitle')}</Text>
          <Text className='empty__desc'>{t('dogsEmptyDesc')}</Text>
          <View className='btn btn--primary dog-empty__btn' onClick={goAdd}>
            ＋ {t('dogsAdd')}
          </View>
        </View>
      )}
    </AppShell>
  )
}
