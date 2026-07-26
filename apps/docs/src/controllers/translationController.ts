import Cookies from "js-cookie";

import { LanguajesType } from "@/utils/types";

let defaultI18n: any = null

export function provideI18n(instance: any): void {
  defaultI18n = instance
}

export default class TranslationComponent {
  constructor(private readonly i18n?: any) {}

  private getI18n(): any {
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
