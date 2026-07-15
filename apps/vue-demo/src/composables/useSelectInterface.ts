import { ref, onMounted, onUnmounted } from 'vue'

export function useSelectInterface() {
  const selectInterface = ref<'popover' | 'action-sheet'>('popover')

  const mql = window.matchMedia('(min-width: 992px)')
  function update(e: MediaQueryListEvent | MediaQueryList) {
    selectInterface.value = e.matches ? 'action-sheet' : 'popover'
  }

  onMounted(() => {
    update(mql)
    mql.addEventListener('change', update)
  })
  onUnmounted(() => {
    mql.removeEventListener('change', update)
  })

  return { selectInterface }
}
