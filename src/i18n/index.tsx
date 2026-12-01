import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import Taro from '@tarojs/taro'
import zhTW, { type Dict } from './locales/zh-TW'
import zhCN from './locales/zh-CN'
import en from './locales/en'
import { LANGS, type Lang } from './types'

const DICTS: Record<Lang, Dict> = {
  'zh-TW': zhTW,
  'zh-CN': zhCN,
  en,
}

const LANG_KEY = 'sma_fresh_language'

export const LANG_LABEL_KEYS: Record<Lang, keyof Dict> = {
  'zh-TW': 'langZhTW',
  'zh-CN': 'langZhCN',
  en: 'langEn',
}

function detectLang(): Lang {
  try {
    const saved = Taro.getStorageSync(LANG_KEY)
    if (typeof saved === 'string' && LANGS.includes(saved as Lang)) {
      return saved as Lang
    }
    const systemLang = String(Taro.getSystemInfoSync().language || '').toLowerCase()
    if (systemLang.startsWith('en')) return 'en'
    if (systemLang.includes('zh_cn') || systemLang.includes('zh-cn')) return 'zh-CN'
  } catch {
    // ignore and use default
  }
  return 'zh-TW'
}

type Translate = (key: keyof Dict, params?: Record<string, string | number>) => string

interface I18nContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Translate
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: PropsWithChildren) {
  const [lang, setLangState] = useState<Lang>(detectLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      Taro.setStorageSync(LANG_KEY, next)
    } catch {
      // ignore storage failures
    }
  }, [])

  const t = useCallback<Translate>(
    (key, params) => {
      let text = DICTS[lang][key] ?? zhTW[key] ?? String(key)
      if (params) {
        Object.keys(params).forEach((name) => {
          text = text.replace(new RegExp(`\\{${name}\\}`, 'g'), String(params[name]))
        })
      }
      return text
    },
    [lang]
  )

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider')
  }
  return ctx
}

export type { Lang }
export { LANGS }
