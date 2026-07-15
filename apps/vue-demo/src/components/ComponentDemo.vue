<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button default-href="/home" />
        </ion-buttons>
        <ion-title>{{ componentName }}</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-card class="ion-margin-bottom">
        <ion-card-header>
          <ion-card-title>Controles de Props</ion-card-title>
          <ion-card-subtitle>Modifica los valores en tiempo real para probar el componente</ion-card-subtitle>
        </ion-card-header>
        <ion-card-content>
          <slot name="controls" />
        </ion-card-content>
      </ion-card>

      <ion-card class="ion-margin-bottom">
        <ion-card-header>
          <ion-card-title>Vista Previa en Vivo</ion-card-title>
        </ion-card-header>
        <ion-card-content class="demo-preview">
          <slot name="preview" />
        </ion-card-content>
      </ion-card>

      <ion-card class="ion-margin-bottom">
        <ion-card-header>
          <ion-card-title>Código de Ejemplo</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <CardCode
            language="vue"
            :prettier-format="true"
            :code="exampleCode"
            :show-copy-button="true"
          >
            <template #icon>
              <ion-icon :icon="logoVue" />
            </template>
          </CardCode>
        </ion-card-content>
      </ion-card>

      <ion-card>
        <ion-card-header>
          <ion-card-title>Documentación de Props</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-grid>
            <ion-row class="ion-hide-md-down header-row">
              <ion-col size="4"><strong>Prop</strong></ion-col>
              <ion-col size="4"><strong>Tipo</strong></ion-col>
              <ion-col size="2"><strong>Default</strong></ion-col>
              <ion-col size="2"><strong>Descripción</strong></ion-col>
            </ion-row>
            <ion-row v-for="prop in propsDoc" :key="prop.name" class="prop-row">
              <ion-col size="12" size-md="4">
                <ion-text color="primary"><code>{{ prop.name }}</code></ion-text>
              </ion-col>
              <ion-col size="12" size-md="4">
                <ion-text><code>{{ prop.type }}</code></ion-text>
              </ion-col>
              <ion-col size="12" size-md="2">
                <ion-badge color="medium">{{ prop.default }}</ion-badge>
              </ion-col>
              <ion-col size="12" size-md="2">
                <ion-text><small>{{ prop.description }}</small></ion-text>
              </ion-col>
            </ion-row>
          </ion-grid>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonBadge,
  IonText,
  IonIcon,
} from '@ionic/vue'
import { logoVue } from 'ionicons/icons'
import { CardCode } from '@dowar/ionic-extra-vue'

defineProps<{
  componentName: string
  propsDoc: Array<{
    name: string
    type: string
    description: string
    default: string
  }>
  exampleCode: string
}>()
</script>

<style scoped>
.header-row {
  border-bottom: 2px solid var(--ion-color-step-200);
  padding-bottom: 8px;
  margin-bottom: 8px;
}
.prop-row {
  padding: 12px 0;
  border-bottom: 1px solid var(--ion-color-step-100);
}
.prop-row:last-child {
  border-bottom: none;
}
code {
  background: var(--ion-color-step-100);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.9em;
}
</style>
