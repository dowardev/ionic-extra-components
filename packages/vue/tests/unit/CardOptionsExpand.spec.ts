import { describe, expect, test } from "vitest";
import { mount } from "@vue/test-utils";
import CardOptionsExpand from "@/componentes/vue/CardOptionsExpand.vue";

describe("CardOptionsExpand.vue", () => {
  test("is a valid Vue component", () => {
    expect(CardOptionsExpand).toBeDefined();
    expect(typeof CardOptionsExpand).toBe("object");
  });

  test("applies card-expand-shadow class when shadow is true (default)", () => {
    const wrapper = mount(CardOptionsExpand);
    expect(wrapper.find("ion-card").classes()).toContain("card-expand-shadow");
  });

  test("applies card-expand-no-shadow class when shadow is false", () => {
    const wrapper = mount(CardOptionsExpand, { props: { shadow: false } });
    expect(wrapper.find("ion-card").classes()).toContain("card-expand-no-shadow");
  });
});
