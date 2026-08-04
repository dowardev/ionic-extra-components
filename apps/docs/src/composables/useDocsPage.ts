import { computed } from "vue"
import { useRoute } from "vue-router"
import { isPlatform } from "@ionic/vue"
import TranslationComponent from "@/controllers/translationController"

const platform: "ios" | "md" = isPlatform("ios") ? "ios" : "md"

export function useDocsPage() {
  const route = useRoute()
  const translationComponent = new TranslationComponent()

  const routeTitles: Record<string, string> = {
    IntroComponent: translationComponent.getTranslation({ key: "pageTitles.introduction" }),
    ButtonExpandComponent: "Button Expand",
    CardAlertComponent: "Card Alert",
    CardExpandOptions: "Card Expand Options",
    CardCode: "Card Code",
    ListComponent: "List / Todo",
    ActionSplitButtonComponent: translationComponent.getTranslation({ key: "pageTitles.actionSplitButton" }),
  }

  const pageTitle = computed(() => {
    const name = route?.name
    if (!name || typeof name !== "string") return ""
    return routeTitles[name] || ""
  })

  function getTranslation(params: { key: string }) {
    return translationComponent.getTranslation(params)
  }

  function setLanguage(params: { lang: "es" | "en" | "pt" }) {
    translationComponent.setLanguage(params)
  }

  function getLanguage() {
    return translationComponent.getLanguage()
  }

  return { platform, pageTitle, getTranslation, setLanguage, getLanguage }
}
