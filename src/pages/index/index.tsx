import { useState } from 'react'
import { View, Text, ScrollView, Image } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import AppShell from '../../components/AppShell'
import logo from '../../assets/logo.png'
import { useI18n, LANG_LABEL_KEYS, LANGS } from '../../i18n'
import { listPets, type Pet } from '../../services/pets'
import { calcDailyKcal } from '../../utils/dog'
import { formatNumber, roundTo } from '../../utils/format'
import './index.scss'

const FEATURES = [
  { icon: '🥩', titleKey: 'homeFeature1Title', descKey: 'homeFeature1Desc' },
  { icon: '🧪', titleKey: 'homeFeature2Title', descKey: 'homeFeature2Desc' },
  { icon: '🐾', titleKey: 'homeFeature3Title', descKey: 'homeFeature3Desc' },
] as const

export default function Index() {
  const { t, lang, setLang } = useI18n()
  const [pets, setPets] = useState<Pet[]>([])

  useDidShow(() => {
    setPets(listPets())
  })

  const firstPet = pets[0]

  const goCalc = () => Taro.reLaunch({ url: '/pages/calculator/index' })
  const goDogs = () => Taro.reLaunch({ url: '/pages/dogs/index' })
  const goDogAdd = () => Taro.navigateTo({ url: '/pages/dog-edit/index' })
  const goDogDetail = (id: string) => Taro.navigateTo({ url: `/pages/dog-detail/index?id=${id}` })

  const switchLanguage = () => {
    Taro.showActionSheet({
      itemList: LANGS.map((item) => t(LANG_LABEL_KEYS[item])),
    })
      .then((res) => {
        const next = LANGS[res.tapIndex]
        if (next && next !== lang) setLang(next)
      })
      .catch(() => undefined)
  }

  return (
    <AppShell active='home'>
      <View className='home-top'>
        <View className='brand'>
          <Image className='brand__logo' src={logo} mode='aspectFit' />
          <View className='brand__text'>
            <Text className='brand__name'>{t('appName')}</Text>
            <Text className='brand__tagline'>{t('appTagline')}</Text>
          </View>
        </View>
        <View className='lang-pill' onClick={switchLanguage}>
          <Text className='lang-pill__icon'>🌐</Text>
          <Text className='lang-pill__text'>{t(LANG_LABEL_KEYS[lang])}</Text>
        </View>
      </View>

      <View className='hero'>
        <View className='hero__deco hero__deco--one' />
        <View className='hero__deco hero__deco--two' />
        <Text className='hero__kicker'>
          {firstPet ? t('homeHeroFor', { name: firstPet.name }) : t('appTagline')}
        </Text>
        <Text className='hero__title'>{t('homeHeroTitle')}</Text>
        <Text className='hero__desc'>{t('homeHeroSubtitle')}</Text>
        <Text className='hero__desc hero__formula'>{t('homeHeroFormula')}</Text>
        <View className='hero__actions'>
          <View className='hero__btn' onClick={goCalc}>
            <Text>{t('homeStartCalc')}</Text>
          </View>
          <View className='hero__ghost' onClick={goDogs}>
            <Text>{t('homeViewDogs')}</Text>
          </View>
        </View>
        <Text className='hero__paw'>🐕</Text>
      </View>


      <View className='section'>
        <View className='section-head'>
          <Text className='section-title'>{t('homeMyDogs')}</Text>
          <Text className='section-link' onClick={goDogs}>
            {t('commonAll')} ›
          </Text>
        </View>

        {pets.length ? (
          <ScrollView scrollX enableFlex className='dog-strip'>
            {pets.map((pet) => (
              <View className='mini-dog' key={pet.id} onClick={() => goDogDetail(pet.id)}>
                <Text className='mini-dog__avatar'>{pet.avatar}</Text>
                <Text className='mini-dog__name'>{pet.name}</Text>
                <Text className='mini-dog__meta'>
                  {pet.weight > 0 ? `${formatNumber(pet.weight)} kg` : t('commonNone')}
                </Text>
                <Text className='mini-dog__kcal'>
                  {pet.weight > 0 ? `${roundTo(calcDailyKcal(pet.weight, pet.activity))} kcal` : '—'}
                </Text>
              </View>
            ))}
            <View className='mini-dog mini-dog--add' onClick={goDogAdd}>
              <Text className='mini-dog__plus'>＋</Text>
              <Text className='mini-dog__add-label'>{t('dogsAdd')}</Text>
            </View>
          </ScrollView>
        ) : (
          <View className='card dog-empty' onClick={goDogAdd}>
            <Text className='empty__icon'>🐶</Text>
            <Text className='empty__title'>{t('homeEmptyDogs')}</Text>
            <Text className='empty__desc'>{t('homeAddFirstDog')}</Text>
            <View className='btn btn--ghost btn--sm dog-empty__btn'>{t('dogsAdd')}</View>
          </View>
        )}
      </View>

      <View className='section'>
        <Text className='section-title'>{t('homeFeaturesTitle')}</Text>
        <View className='feature-list'>
          {FEATURES.map((feature) => (
            <View className='feature' key={feature.titleKey}>
              <View className='feature__icon'>
                <Text>{feature.icon}</Text>
              </View>
              <View className='feature__body'>
                <Text className='feature__title'>{t(feature.titleKey)}</Text>
                <Text className='feature__desc'>{t(feature.descKey)}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <Text className='home-footer'>{t('settingsDisclaimer')}</Text>
    </AppShell>
  )
}
