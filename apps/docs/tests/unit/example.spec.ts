import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import HomePage from '@/views/HomePage.vue'
import { describe, expect, test } from 'vitest'
import { provideI18n } from '@/controllers/translationController'
import es from '../../i18n/es.json'
import en from '../../i18n/en.json'

const i18n = createI18n({ legacy: false, locale: 'en', fallbackLocale: 'es', messages: { en, es } })
provideI18n(i18n)

describe('HomePage.vue', () => {
  test('renders home vue', () => {
    const wrapper = mount(HomePage, { global: { plugins: [i18n] } })
    expect(wrapper.text()).toMatch('Components for your Ionic Framework projects')
  })
})
