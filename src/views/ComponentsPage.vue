<template>
  <ion-page>
    <ion-header class="ion-no-border" mode="ios">
      <ion-toolbar>
        <ion-title>Componentes</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-row>
        <ion-col size="12" size-lg="2">
          <ComponentsListComponent />
        </ion-col>

        <!-- content -->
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
              <div v-if="$route.name == 'ButtonExpandComponent'">
                <ButtoneExpandComponent />
              </div>
            </ion-col>
          </ion-row>
        </ion-col>
      </ion-row>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonPage } from "@ionic/vue";
// components
import ComponentsListComponent from "@/components/ComponentsListComponent.vue";
import ButtoneExpandComponent from "@/components/ButtonExpandComponent.vue";
</script>
