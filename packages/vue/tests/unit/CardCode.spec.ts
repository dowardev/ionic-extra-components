import { mount } from "@vue/test-utils";
import { describe, expect, test, vi, beforeEach } from "vitest";
import CardCode from "@/lib/componentes/vue/CardCode.vue";

vi.mock("prismjs", () => ({
  default: {
    languages: {
      javascript: {},
      typescript: {},
      python: {},
    },
    highlight: vi.fn((code: string) => code),
  },
}));

Object.assign(navigator, {
  clipboard: {
    writeText: vi.fn(() => Promise.resolve()),
  },
});

async function flushPromises(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 0));
}

const ionStubs = {
  "ion-card": { template: "<div class='ion-card'><slot /></div>" },
  "ion-card-header": { template: "<div class='ion-card-header'><slot /></div>" },
  "ion-card-title": { template: "<div class='ion-card-title'><slot /></div>" },
  "ion-card-content": { template: "<div class='ion-card-content'><slot /></div>" },
  "ion-button": {
    template: '<button class="ion-button-stub" @click="$emit(\'click\')"><slot /></button>',
  },
  "ion-icon": { template: "<span class='ion-icon-stub' />" },
};

function mountComponent(props: Record<string, unknown> = {}) {
  return mount(CardCode, {
    props: { code: "test", ...props },
    global: { stubs: ionStubs },
  });
}

describe("CardCode.vue", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renderiza el código pasado como prop", async () => {
    const code = "const x = 1;";
    const wrapper = mountComponent({ code });
    await flushPromises();
    expect(wrapper.find(".code-block").exists()).toBe(true);
    expect(wrapper.html()).toContain(code);
  });

  test("renderiza placeholder cuando code está vacío", async () => {
    const wrapper = mountComponent({ code: "" });
    await flushPromises();
    expect(wrapper.find(".placeholder-text").exists()).toBe(true);
    expect(wrapper.find(".code-block").exists()).toBe(false);
  });

  test("muestra el botón de copiar por defecto", async () => {
    const wrapper = mountComponent();
    await flushPromises();
    expect(wrapper.find("button.ion-button-stub").exists()).toBe(true);
  });

  test("oculta el botón de copiar cuando showCopyButton es false", async () => {
    const wrapper = mountComponent({ showCopyButton: false });
    await flushPromises();
    expect(wrapper.find("button.ion-button-stub").exists()).toBe(false);
  });

  test("emite evento copy al hacer clic en copiar", async () => {
    const code = "test code";
    const wrapper = mountComponent({ code });
    await flushPromises();
    await wrapper.find("button.ion-button-stub").trigger("click");
    await flushPromises();
    expect(wrapper.emitted("copy")).toBeTruthy();
    expect(wrapper.emitted("copy")?.[0]).toEqual([code]);
  });

  test("aplica clase line-numbers cuando lineNumbers es true", async () => {
    const wrapper = mountComponent({ code: "line1\nline2", lineNumbers: true });
    await flushPromises();
    expect(wrapper.find(".code-block.line-numbers").exists()).toBe(true);
  });

  test("muestra el slot title", async () => {
    const wrapper = mount(CardCode, {
      props: { code: "test", showCopyButton: false },
      slots: { title: "Mi código" },
      global: { stubs: ionStubs },
    });
    await flushPromises();
    expect(wrapper.text()).toContain("Mi código");
  });

  test("cambia el feedback visual después de copiar", async () => {
    const wrapper = mountComponent();
    await flushPromises();
    await wrapper.find("button.ion-button-stub").trigger("click");
    await flushPromises();
    expect(wrapper.text()).toContain("Copiado");
  });
});
