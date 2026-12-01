import { ReactNode, useMemo } from 'react'
import { View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import TabBar, { type TabKey } from '../TabBar'
import './index.scss'

interface AppShellProps {
  children: ReactNode
  active?: TabKey
}

export default function AppShell({ children, active }: AppShellProps) {
  const topInset = useMemo(() => {
    try {
      return Taro.getSystemInfoSync().statusBarHeight || 0
    } catch {
      return 0
    }
  }, [])

  return (
    <View className='app-screen' style={{ paddingTop: `${topInset + 8}px` }}>
      <View className={`app-body ${active ? 'app-body--tab' : ''}`}>{children}</View>
      {active ? <TabBar active={active} /> : null}
    </View>
  )
}
