import { describe, expect, test } from "vitest";
import ActionSplitButton from "@/componentes/vue/ActionSplitButton.vue";

describe("ActionSplitButton.vue", () => {
  test("is a valid Vue component", () => {
    expect(ActionSplitButton).toBeDefined();
    expect(typeof ActionSplitButton).toBe("object");
  });
});
