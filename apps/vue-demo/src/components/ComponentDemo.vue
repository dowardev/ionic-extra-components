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
      <div class="demo-shell">
        <ion-grid>
          <ion-row>
            <ion-col size="12" size-lg="6">
              <ion-card class="ion-margin-bottom">
                <ion-card-header>
                  <ion-card-title>Controles de Props</ion-card-title>
                  <ion-card-subtitle>Modifica los valores en tiempo real para probar el componente</ion-card-subtitle>
                </ion-card-header>
                <ion-card-content>
                  <slot name="controls" />
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-lg="6">
              <ion-card class="ion-margin-bottom">
                <ion-card-header>
                  <ion-card-title>Vista Previa en Vivo</ion-card-title>
                  <ion-chip slot="end" color="success" size="small">EN VIVO</ion-chip>
                </ion-card-header>
                <ion-card-content class="demo-preview">
                  <slot name="preview" />
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-lg="6">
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
            </ion-col>
            <ion-col size="12" size-lg="6">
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
                      <ion-col size="12" size-md="4" data-label="Prop">
                        <ion-text color="primary"><code>{{ prop.name }}</code></ion-text>
                      </ion-col>
                      <ion-col size="12" size-md="4" data-label="Tipo">
                        <ion-text><code>{{ prop.type }}</code></ion-text>
                      </ion-col>
                      <ion-col size="12" size-md="2" data-label="Default">
                        <ion-badge color="medium">{{ prop.default }}</ion-badge>
                      </ion-col>
                      <ion-col size="12" size-md="2" data-label="Descripción">
                        <ion-text><small>{{ prop.description }}</small></ion-text>
                      </ion-col>
                    </ion-row>
                  </ion-grid>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>
      </div>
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
  IonChip,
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
.demo-shell {
  max-width: 1200px;
  margin-inline: auto;
}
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

@media (max-width: 767px) {
  .prop-row ion-col {
    padding-block: 2px;
  }
  .prop-row ion-col::before {
    content: attr(data-label);
    display: inline-block;
    font-weight: 600;
    font-size: 0.75rem;
    color: var(--ion-color-medium);
    margin-right: 0.5rem;
    min-width: 4.5rem;
  }
}
</style>
