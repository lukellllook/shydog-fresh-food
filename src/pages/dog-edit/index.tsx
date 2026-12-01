import { useState } from 'react'
import { Input, Picker, Switch, Text, Textarea, View } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import AppShell from '../../components/AppShell'
import PageHeader from '../../components/PageHeader'
import { useI18n } from '../../i18n'
import {
  AVATAR_OPTIONS,
  createPetDraft,
  getPet,
  upsertPet,
  type Pet,
} from '../../services/pets'
import {
  ACTIVITY_LABEL_KEYS,
  ACTIVITY_OPTIONS,
  localizeName,
  type ActivityLevel,
  type Gender,
} from '../../utils/dog'
import { todayString } from '../../utils/format'
import { ingredientMap } from '../../data/ingredients'
import IngredientPicker from '../calculator/IngredientPicker'
import './index.scss'

export default function DogEdit() {
  const { t, lang } = useI18n()
  const router = useRouter()
  const petId = router.params?.id || ''
  const [existing] = useState<Pet | undefined>(() => (petId ? getPet(petId) : undefined))
  const [isEditing] = useState<boolean>(Boolean(existing))
  const [form, setForm] = useState<Pet>(() => existing || createPetDraft())
  const [weightText, setWeightText] = useState<string>(() =>
    existing && existing.weight > 0 ? String(existing.weight) : ''
  )
  const [pickerOpen, setPickerOpen] = useState(false)

  const patch = (partial: Partial<Pet>) => setForm((prev) => ({ ...prev, ...partial }))

  const toggleForbidden = (ingredientId: string) => {
    setForm((prev) => {
      const exists = prev.forbiddenIngredientIds.includes(ingredientId)
      return {
        ...prev,
        forbiddenIngredientIds: exists
          ? prev.forbiddenIngredientIds.filter((id) => id !== ingredientId)
          : [...prev.forbiddenIngredientIds, ingredientId],
      }
    })
  }

  const goBack = () => {
    Taro.navigateBack({ delta: 1 }).catch(() => {
      Taro.reLaunch({ url: '/pages/dogs/index' })
    })
  }

  const genderIndex = form.gender === 'female' ? 1 : 0
  const genderLabels = [t('genderMale'), t('genderFemale')]
  const activityIndex = Math.max(ACTIVITY_OPTIONS.indexOf(form.activity), 0)
  const activityLabels = ACTIVITY_OPTIONS.map((item) => t(ACTIVITY_LABEL_KEYS[item]))

  const handleSave = () => {
    const name = form.name.trim()
    const weight = Number.parseFloat(weightText)

    if (!name) {
      Taro.showToast({ title: t('dogNameRequired'), icon: 'none' })
      return
    }
    if (!Number.isFinite(weight) || weight <= 0) {
      Taro.showToast({ title: t('dogWeightRequired'), icon: 'none' })
      return
    }

    upsertPet({ ...form, name, weight })
    Taro.showToast({ title: t('dogSaved'), icon: 'success', duration: 900 })
    setTimeout(goBack, 600)
  }

  return (
    <AppShell>
      <PageHeader
        title={isEditing ? t('dogFormEdit') : t('dogFormAdd')}
        onBack={goBack}
      />

      <View className='form-card'>
        <Text className='form-card__label'>{t('dogAvatar')}</Text>
        <View className='avatar-row'>
          {AVATAR_OPTIONS.map((avatar) => (
            <View
              key={avatar}
              className={`avatar-option ${form.avatar === avatar ? 'avatar-option--active' : ''}`}
              onClick={() => patch({ avatar })}
            >
              <Text>{avatar}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className='form-card'>
        <View className='field'>
          <View className='field__label'>
            {/* <Text>{t('dogName')}</Text> */}
          </View>
          <Input
            className='input'
            value={form.name}
            placeholder={t('dogNamePlaceholder')}
            placeholderClass='input-placeholder'
            maxlength={20}
            onInput={(event) => patch({ name: event.detail.value })}
          />
        </View>

        <View className='field'>
          <View className='field__label'>
            <Text>{t('dogBreed')}</Text>
            <Text className='field__hint'>{t('commonOptional')}</Text>
          </View>
          <Input
            className='input'
            value={form.breed}
            placeholder={t('dogBreedPlaceholder')}
            placeholderClass='input-placeholder'
            maxlength={30}
            onInput={(event) => patch({ breed: event.detail.value })}
          />
        </View>

        <View className='field'>
          <View className='field__label'>
            <Text>{t('dogGender')}</Text>
          </View>
          <Picker
            mode='selector'
            range={genderLabels}
            value={genderIndex}
            onChange={(event) =>
              patch({ gender: Number(event.detail.value) === 1 ? 'female' : ('male' as Gender) })
            }
          >
            <View className='picker-value'>
              <Text>{genderLabels[genderIndex]}</Text>
              <Text className='picker-value__arrow'>▾</Text>
            </View>
          </Picker>
        </View>

        <View className='field'>
          <View className='field__label'>
            <Text>{t('dogBirthday')}</Text>
            <Text className='field__hint'>{t('commonOptional')}</Text>
          </View>
          <Picker
            mode='date'
            value={form.birthDate || todayString()}
            start='2000-01-01'
            end={todayString()}
            onChange={(event) => patch({ birthDate: event.detail.value })}
          >
            <View className='picker-value'>
              <Text className={form.birthDate ? '' : 'picker-value__placeholder'}>
                {form.birthDate || t('commonNone')}
              </Text>
              <Text className='picker-value__arrow'>▾</Text>
            </View>
          </Picker>
        </View>
      </View>

      <View className='form-card'>
        <View className='field'>
          <View className='field__label'>
            <Text>{t('dogWeight')}</Text>
          </View>
          <View className='weight-input'>
            <Input
              className='input weight-input__field'
              type='digit'
              value={weightText}
              placeholder='0.0'
              placeholderClass='input-placeholder'
              onInput={(event) => setWeightText(event.detail.value)}
            />
            <Text className='weight-input__unit'>kg</Text>
          </View>
        </View>

        <View className='field'>
          <View className='field__label'>
            <Text>{t('dogActivity')}</Text>
          </View>
          <Picker
            mode='selector'
            range={activityLabels}
            value={activityIndex}
            onChange={(event) =>
              patch({
                activity:
                  ACTIVITY_OPTIONS[Number(event.detail.value)] || ('medium' as ActivityLevel),
              })
            }
          >
            <View className='picker-value'>
              <Text>{activityLabels[activityIndex]}</Text>
              <Text className='picker-value__arrow'>▾</Text>
            </View>
          </Picker>
        </View>

        <View className='switch-row'>
          <Text className='switch-row__label'>{t('dogNeutered')}</Text>
          <Switch
            checked={form.neutered}
            color='#EF6A3A'
            onChange={(event) => patch({ neutered: event.detail.value })}
          />
        </View>
      </View>

      <View className='form-card'>
        <View className='field'>
          <View className='field__label'>
            <Text>{t('dogForbiddenTitle')}</Text>
            <Text className='field__hint'>{t('commonOptional')}</Text>
          </View>
          <Text className='forbidden-hint'>{t('dogForbiddenHint')}</Text>
          {form.forbiddenIngredientIds.length ? (
            <View className='forbidden-chips'>
              {form.forbiddenIngredientIds.map((id) => {
                const item = ingredientMap[id]
                if (!item) return null
                return (
                  <View className='forbidden-chip' key={id} onClick={() => toggleForbidden(id)}>
                    <Text className='forbidden-chip__name'>
                      {localizeName(item.names, lang)}
                    </Text>
                    <Text className='forbidden-chip__x'>✕</Text>
                  </View>
                )
              })}
            </View>
          ) : (
            <Text className='forbidden-empty'>{t('dogForbiddenEmpty')}</Text>
          )}
          <View className='forbidden-add' onClick={() => setPickerOpen(true)}>
            <Text className='forbidden-add__plus'>＋</Text>
            <Text>{t('dogForbiddenAdd')}</Text>
          </View>
        </View>
      </View>

      <View className='form-card'>
        <View className='field form-card__last-field'>
          <View className='field__label'>
            <Text>{t('dogNotes')}</Text>
            <Text className='field__hint'>{t('commonOptional')}</Text>
          </View>
          <Textarea
            className='textarea'
            value={form.notes}
            placeholder={t('dogNotesPlaceholder')}
            placeholderClass='input-placeholder'
            maxlength={200}
            onInput={(event) => patch({ notes: event.detail.value })}
          />
        </View>
      </View>

      <View className='btn btn--primary btn--block save-btn' onClick={handleSave}>
        {t('commonSave')}
      </View>

      <IngredientPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onPick={(item) => toggleForbidden(item.id)}
        title={t('dogForbiddenPickerTitle')}
        hint={t('dogForbiddenPickerHint')}
        selectedIds={form.forbiddenIngredientIds}
      />
    </AppShell>
  )
}
