import { ReactNode } from 'react'
import { View, Text } from '@tarojs/components'
import './index.scss'

interface PageHeaderProps {
  title: string
  subtitle?: string
  eyebrow?: string
  onBack?: () => void
  right?: ReactNode
}

export default function PageHeader({ title, subtitle, eyebrow, onBack, right }: PageHeaderProps) {
  return (
    <View className='page-head'>
      {onBack ? (
        <View className='page-head__back' onClick={onBack}>
          <Text className='page-head__back-icon'>‹</Text>
        </View>
      ) : null}
      <View className='page-head__text'>
        {eyebrow ? <Text className='page-head__eyebrow'>{eyebrow}</Text> : null}
        <Text className='page-head__title'>{title}</Text>
        {subtitle ? <Text className='page-head__subtitle'>{subtitle}</Text> : null}
      </View>
      {right ? <View className='page-head__right'>{right}</View> : null}
    </View>
  )
}
