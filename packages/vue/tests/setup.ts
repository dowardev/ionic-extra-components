import { IonicVue } from "@ionic/vue";
import * as ionComponents from "@ionic/vue";
import { config } from "@vue/test-utils";
import type { Component } from "vue";

config.global.plugins = [IonicVue];

// Register all Ion* components globally so mounted components resolve
// ion-* elements (e.g. ion-card) without "Failed to resolve component".
// The /^Ion[A-Z]/ guard skips IonicVue, IonicSafeString, IonicSlides.
for (const [name, component] of Object.entries(ionComponents)) {
  if (/^Ion[A-Z]/.test(name)) {
    config.global.components[name] = component as Component;
  }
}