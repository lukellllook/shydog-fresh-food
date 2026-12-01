import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useI18n } from '../../i18n'
import type { Dict } from '../../i18n/locales/zh-TW'
import './index.scss'

export type TabKey = 'home' | 'calc' | 'dogs' | 'settings'

interface TabItem {
  key: TabKey
  icon: string
  labelKey: keyof Dict
  path: string
}

const TABS: TabItem[] = [
  { key: 'home', icon: '🏠', labelKey: 'tabHome', path: '/pages/index/index' },
  { key: 'calc', icon: '🥣', labelKey: 'tabCalc', path: '/pages/calculator/index' },
  { key: 'dogs', icon: '🐶', labelKey: 'tabDogs', path: '/pages/dogs/index' },
  { key: 'settings', icon: '⚙️', labelKey: 'tabSettings', path: '/pages/settings/index' },
]

interface TabBarProps {
  active: TabKey
}

export default function TabBar({ active }: TabBarProps) {
  const { t } = useI18n()

  const handleTap = (item: TabItem) => {
    if (item.key === active) return
    Taro.reLaunch({ url: item.path })
  }

  return (
    <View className='tabbar'>
      {TABS.map((item) => (
        <View
          key={item.key}
          className={`tabbar__item ${item.key === active ? 'tabbar__item--active' : ''}`}
          onClick={() => handleTap(item)}
        >
          <Text className='tabbar__icon'>{item.icon}</Text>
          <Text className='tabbar__label'>{t(item.labelKey)}</Text>
        </View>
      ))}
    </View>
  )
}
