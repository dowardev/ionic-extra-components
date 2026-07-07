import { describe, expect, test } from "vitest";
import CardCode from "@/componentes/vue/CardCode.vue";

describe("CardCode.vue", () => {
  test("is a valid Vue component", () => {
    expect(CardCode).toBeDefined();
    expect(typeof CardCode).toBe("object");
  });
});
