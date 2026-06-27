import { mount } from "@vue/test-utils";
import HomePage from "@/views/HomePage.vue";
import { describe, expect, test } from "vitest";

describe("HomePage.vue", () => {
  test("renders CardCode component", () => {
    const wrapper = mount(HomePage, {
      global: {
        stubs: {
          "ion-row": { template: "<div><slot /></div>" },
          "ion-col": { template: "<div><slot /></div>" },
        },
      },
    });
    expect(wrapper.text()).toContain("Ejemplo de c\u00f3digo");
  });
});
