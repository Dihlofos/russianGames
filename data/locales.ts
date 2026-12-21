import commonRu from './common/ru'
import dummyRu from './pages/dummy/ru'
import indexRu from './pages/index/ru'
import { applyTypography } from './typography'

export const SUPPORTED_LOCALES = ['ru', 'en'] as const
export const DEFAULT_LOCALE = 'ru'

export const localeData = {
  ru: applyTypography({
    common: commonRu,
    pages: { index: indexRu, dummy: dummyRu },
  }, 'ru')
}
