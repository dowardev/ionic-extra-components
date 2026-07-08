import Cookies from "js-cookie";
import i18n from "@/main";

// interface
import { LanguajesType } from "@/utils/types";

export default class TranslationComponent {
  setLanguage(params: { lang: LanguajesType }): void {
    const { lang } = params;

    Cookies.set("lang", lang);
    i18n.global.locale = lang;
  }

  getLanguage(): LanguajesType {
    const lang = Cookies.get("lang") || window.navigator.language;
    return lang.substring(0, 2) as LanguajesType;
  }

  getTranslation(params: { key: string }): string {
    const { key: word } = params;
    return i18n.global.t(word);
  }
}
