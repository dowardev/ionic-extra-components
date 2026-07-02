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
  itemKeys: Ref<number[]>;
  insertElement: (value: string) => void;
  deleteElement: (index: number) => void;
  getElements: () => T[];
};

let globalKeyCounter = 0;

function generateKeys(length: number): number[] {
  return Array.from({ length }, () => globalKeyCounter++);
}

export function useElementList<T>({
  elements: initialElements,
  emit,
  createItem,
  onBeforeEmit,
}: UseElementListOptions<T>): UseElementListReturn<T> {
  const elements = ref<T[]>(
    initialElements ? [...initialElements] : [],
  ) as Ref<T[]>;
  const itemKeys = ref<number[]>(generateKeys(elements.value.length));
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
    itemKeys.value = [...itemKeys.value, globalKeyCounter++];
    inputValue.value = "";
  }

  function deleteElement(index: number) {
    elements.value = elements.value.filter((_, i) => i !== index);
    itemKeys.value = itemKeys.value.filter((_, i) => i !== index);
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
    itemKeys,
    insertElement,
    deleteElement,
    getElements,
  };
}
