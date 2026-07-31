import Cookies from "js-cookie";

import { LanguajesType } from "@/utils/types";

interface TranslationI18n {
  global: {
    locale: string
    t: (key: string) => string
  }
}

let defaultI18n: TranslationI18n | null = null

export function provideI18n(instance: TranslationI18n): void {
  defaultI18n = instance
}

export default class TranslationComponent {
  constructor(private readonly i18n?: TranslationI18n) {}

  private getI18n(): TranslationI18n {
    if (this.i18n) return this.i18n
    if (!defaultI18n) throw new Error("i18n not provided. Call provideI18n() first.")
    return defaultI18n
  }

  setLanguage(params: { lang: LanguajesType }): void {
    const { lang } = params

    Cookies.set("lang", lang)
    this.getI18n().global.locale = lang
  }

  getLanguage(): LanguajesType {
    const lang = Cookies.get("lang") || window.navigator.language
    return lang.substring(0, 2) as LanguajesType
  }

  getTranslation(params: { key: string }): string {
    const { key: word } = params
    return this.getI18n().global.t(word)
  }
}
