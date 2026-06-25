import { ref, watch, type Ref } from "vue";

export type UseElementListOptions<T> = {
  elements?: T[];
  emit: (event: any, ...args: any[]) => void;
  createItem: (value: string, index: number) => T;
  onBeforeEmit?: (elements: T[]) => void;
};

export type UseElementListReturn<T> = {
  elements: Ref<T[]>;
  inputValue: Ref<string>;
  elementSelected: Ref<number>;
  elementEditIndex: Ref<number>;
  elementEditValue: Ref<string>;
  insertElement: (value: string) => void;
  deleteElement: (index: number) => void;
  getElements: () => T[];
};

export function useElementList<T>({
  elements: initialElements,
  emit,
  createItem,
  onBeforeEmit,
}: UseElementListOptions<T>): UseElementListReturn<T> {
  const elements = ref<T[]>(
    initialElements ? [...initialElements] : [],
  ) as Ref<T[]>;
  const inputValue = ref("");
  const elementSelected = ref(-1);
  const elementEditIndex = ref(-1);
  const elementEditValue = ref("");

  watch(
    elements,
    (newElements) => {
      onBeforeEmit?.(newElements as T[]);
      emit("change", newElements);
    },
    { deep: true },
  );

  function insertElement(value: string) {
    const newItem = createItem(value, elements.value.length);
    elements.value = [...elements.value, newItem];
    inputValue.value = "";
  }

  function deleteElement(index: number) {
    elements.value = elements.value.filter((_, i) => i !== index);
  }

  function getElements(): T[] {
    return elements.value;
  }

  return {
    elements,
    inputValue,
    elementSelected,
    elementEditIndex,
    elementEditValue,
    insertElement,
    deleteElement,
    getElements,
  };
}
