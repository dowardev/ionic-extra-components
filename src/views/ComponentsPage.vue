<template>
  <ion-split-pane content-id="main-content" when="(min-width: 768px)">
    <ion-menu
      menu-id="components-menu"
      content-id="main-content"
      style="--side-max-width: 340px"
    >
      <ion-header mode="ios" class="ion-no-border">
        <ion-toolbar>
          <ion-title> Ionic components </ion-title>
        </ion-toolbar>
      </ion-header>

      <ion-content>
        <ComponentsListComponent />
      </ion-content>
    </ion-menu>

    <ion-page id="main-content">
      <ion-header class="ion-no-border" mode="ios">
        <ion-toolbar>
          <ion-buttons slot="start">
            <!-- El botón solo es visible cuando el split-pane no está activo en pantallas pequeñas -->
            <ion-menu-button
              menu="components-menu"
              :mode="platform"
            ></ion-menu-button>
          </ion-buttons>
          <ion-title>Componentes</ion-title>
        </ion-toolbar>
      </ion-header>

      <ion-content>
        <ion-row>
          <!-- contenido principal -->
          <ion-col
            style="
              display: flex;
              justify-content: center;
              height: 90dvh;
              overflow: auto;
            "
          >
            <ion-row style="display: flex; justify-content: center">
              <ion-col size="12" size-lg="6">
                <div v-if="$route.name === 'ButtonExpandComponent'">
                  <ButtoneExpandComponent />
                </div>
              </ion-col>
            </ion-row>
          </ion-col>
        </ion-row>
      </ion-content>
    </ion-page>
  </ion-split-pane>
</template>

<script setup lang="ts">
import { IonContent, IonPage, IonMenu, isPlatform } from "@ionic/vue";
// components
import ComponentsListComponent from "@/components/ComponentsListComponent.vue";
import ButtoneExpandComponent from "@/components/ButtonExpandComponent.vue";

// vars
const platform = isPlatform("ios") ? "ios" : "md";
// end vars
</script>
