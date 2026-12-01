import { useMemo, useState } from 'react'
import { Input, ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { ingredients, type Ingredient, type IngredientCategory } from '../../data/ingredients'
import { CATEGORY_ICON, CATEGORY_LABEL_KEYS, CATEGORY_ORDER } from '../../data/categories'
import { useI18n } from '../../i18n'
import { localizeName } from '../../utils/dog'
import './index.scss'

interface IngredientPickerProps {
  open: boolean
  onClose: () => void
  onPick: (item: Ingredient) => void
  title?: string
  hint?: string
  /** 已在清單中的食材，顯示「已加入」 */
  selectedIds?: string[]
  /** 目前狗狗的禁忌食材，不可點選 */
  disabledIds?: string[]
}

export default function IngredientPicker({
  open,
  onClose,
  onPick,
  title,
  hint,
  selectedIds,
  disabledIds,
}: IngredientPickerProps) {
  const { t, lang } = useI18n()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<IngredientCategory | 'all'>('all')

  const list = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    return ingredients.filter((item) => {
      if (category !== 'all' && item.category !== category) return false
      if (!keyword) return true
      return Object.values(item.names).some((name) => name.toLowerCase().includes(keyword))
    })
  }, [query, category])

  if (!open) return null

  const handlePick = (item: Ingredient, disabled: boolean) => {
    if (disabled) {
      Taro.showToast({
        title: t('calcPickerBlocked', { name: localizeName(item.names, lang) }),
        icon: 'none',
        duration: 1400,
      })
      return
    }
    onPick(item)
  }

  return (
    <View className='picker-mask' onClick={onClose}>
      <View className='picker' onClick={(event) => event.stopPropagation()}>
        <View className='picker__handle' />
        <View className='picker__head'>
          <View className='picker__head-text'>
            <Text className='picker__title'>{title || t('calcPickerTitle')}</Text>
            <Text className='picker__hint'>{hint || t('calcPickerHint')}</Text>
          </View>
          <View className='picker__close' onClick={onClose}>
            <Text>✕</Text>
          </View>
        </View>

        <View className='picker__search'>
          <Text className='picker__search-icon'>🔍</Text>
          <Input
            className='picker__search-input'
            value={query}
            placeholder={t('commonSearch')}
            placeholderClass='picker__search-placeholder'
            confirmType='search'
            onInput={(event) => setQuery(event.detail.value)}
          />
        </View>

        <ScrollView scrollX className='picker__cats'>
          <View
            className={`picker__cat ${category === 'all' ? 'picker__cat--active' : ''}`}
            onClick={() => setCategory('all')}
          >
            {t('commonAll')}
          </View>
          {CATEGORY_ORDER.map((cat) => (
            <View
              key={cat}
              className={`picker__cat ${category === cat ? 'picker__cat--active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {t(CATEGORY_LABEL_KEYS[cat])}
            </View>
          ))}
        </ScrollView>

        <ScrollView scrollY className='picker__list'>
          {list.map((item) => {
            const disabled = Boolean(disabledIds?.includes(item.id))
            const selected = Boolean(selectedIds?.includes(item.id))
            return (
              <View
                className={`picker__item ${disabled ? 'picker__item--disabled' : ''} ${
                  selected ? 'picker__item--selected' : ''
                }`}
                key={item.id}
                onClick={() => handlePick(item, disabled)}
              >
                <View className='picker__item-icon'>
                  <Text>{CATEGORY_ICON[item.category]}</Text>
                </View>
                <View className='picker__item-body'>
                  <Text className='picker__item-name'>{localizeName(item.names, lang)}</Text>
                  <Text className='picker__item-sub'>
                    {item.kcal} kcal · {t('commonPer100g')}
                  </Text>
                </View>
                {disabled ? (
                  <Text className='picker__tag'>{t('calcPickerForbidden')}</Text>
                ) : selected ? (
                  <View className='picker__item-add picker__item-add--selected'>
                    <Text>✓</Text>
                  </View>
                ) : (
                  <View className='picker__item-add'>
                    <Text>＋</Text>
                  </View>
                )}
              </View>
            )
          })}
          {list.length === 0 ? <View className='picker__empty'>{t('commonNone')}</View> : null}
        </ScrollView>
      </View>
    </View>
  )
}
