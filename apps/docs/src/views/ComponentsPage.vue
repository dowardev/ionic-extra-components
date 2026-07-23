<template>
  <ion-page>
    <ion-split-pane when="lg" content-id="main">
      <ion-menu
        menu-id="components-menu"
        content-id="main"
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

      <ion-router-outlet id="main" />
    </ion-split-pane>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonContent,
  IonPage,
  IonMenu,
  IonSplitPane,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonRouterOutlet,
} from "@ionic/vue"
import ComponentsListComponent from "@/components/ComponentsListComponent.vue"
</script>
