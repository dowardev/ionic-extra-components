// 1. Imports (vue/ionicons/ionic)
import { ref, computed } from "vue"

// Module-level state (singleton)
const mode = ref<"docs" | "playground">("docs")
const mql = window.matchMedia("(min-width: 992px)")
const isDesktop = ref(mql.matches)
mql.addEventListener("change", (e: MediaQueryListEvent) => {
  isDesktop.value = e.matches
})

export function useDocViewer() {
  // 8. Computed
  const isPlayground = computed(() => mode.value === "playground")

  // 10. Functions
  function toggleMode() {
    mode.value = mode.value === "docs" ? "playground" : "docs"
  }

  return { mode, isPlayground, isDesktop, toggleMode }
}
