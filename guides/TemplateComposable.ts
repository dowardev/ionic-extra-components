// 1. Imports (vue only - no ionic in composables)
import { ref, computed, watch, type Ref } from 'vue'

// 2. Types
export type UseMyComposableOptions<T> = {
  initialValue?: T
  onChange?: (value: T) => void
}

export type UseMyComposableReturn<T> = {
  value: Ref<T>
  doubled: Ref<number>
  setValue: (params: { newValue: T }) => void
  reset: () => void
}

// 3. Implementation
export function useMyComposable<T = string>({
  initialValue,
  onChange,
}: UseMyComposableOptions<T> = {}): UseMyComposableReturn<T> {
  const value = ref(initialValue) as Ref<T>

  watch(value, (newVal) => {
    onChange?.(newVal as T)
  })

  const doubled = computed(() => {
    if (typeof value.value === 'number') {
      return (value.value as number) * 2 as unknown as T
    }
    return value.value
  })

  function setValue(params: { newValue: T }) {
    const { newValue } = params
    value.value = newValue
  }

  function reset() {
    value.value = initialValue as T
  }

  return {
    value,
    doubled,
    setValue,
    reset,
  }
}
