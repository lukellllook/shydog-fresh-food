import { Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import AppShell from '../../components/AppShell'
import PageHeader from '../../components/PageHeader'
import { LANGS, LANG_LABEL_KEYS, useI18n } from '../../i18n'
import { DEFAULT_RECIPE, saveRecipe } from '../../services/pets'
import './index.scss'

const APP_VERSION = '1.0.0'

export default function Settings() {
  const { t, lang, setLang } = useI18n()

  const handleReset = async () => {
    try {
      const res = await Taro.showModal({
        title: t('settingsResetConfirmTitle'),
        content: t('settingsResetConfirm'),
        confirmText: t('commonConfirm'),
        cancelText: t('commonCancel'),
        confirmColor: '#EF6A3A',
      })
      if (!res.confirm) return
      saveRecipe(DEFAULT_RECIPE)
      Taro.showToast({ title: t('settingsResetDone'), icon: 'success', duration: 1200 })
    } catch {
      // ignore
    }
  }

  return (
    <AppShell active='settings'>
      <PageHeader
        eyebrow={t('appName')}
        title={t('settingsTitle')}
        subtitle={t('settingsSubtitle')}
      />

      <View className='settings-card'>
        <View className='settings-card__head'>
          <View className='settings-icon'>🌐</View>
          <View className='settings-card__head-text'>
            <Text className='settings-card__title'>{t('settingsLanguageTitle')}</Text>
            <Text className='settings-card__desc'>{t('langHint')}</Text>
          </View>
        </View>

        <View className='lang-list'>
          {LANGS.map((item) => (
            <View
              key={item}
              className={`lang-option ${item === lang ? 'lang-option--active' : ''}`}
              onClick={() => setLang(item)}
            >
              <Text className='lang-option__label'>{t(LANG_LABEL_KEYS[item])}</Text>
              <View className={`lang-option__check ${item === lang ? 'lang-option__check--on' : ''}`}>
                {item === lang ? <Text>✓</Text> : null}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* <View className='settings-card'>
        <View className='settings-card__head'>
          <View className='settings-icon'>📊</View>
          <View className='settings-card__head-text'>
            <Text className='settings-card__title'>{t('settingsDataTitle')}</Text>
          </View>
        </View>
        <Text className='settings-card__body'>{t('settingsDataDesc')}</Text>
      </View> */}

      <View className='settings-card'>
        <View className='settings-card__head'>
          <View className='settings-icon'>🐾</View>
          <View className='settings-card__head-text'>
            <Text className='settings-card__title'>{t('settingsAboutTitle')}</Text>
            <Text className='settings-card__desc'>{t('settingsAboutDesc')}</Text>
          </View>
        </View>
        <Text className='settings-version'>{t('settingsVersion', { version: APP_VERSION })}</Text>
      </View>

      <Text className='settings-disclaimer'>{t('settingsDisclaimer')}</Text>
    </AppShell>
  )
}
