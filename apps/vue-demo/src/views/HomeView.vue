<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Vue Demo - Componentes</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-card class="ion-margin-top">
        <ion-card-header>
          <ion-card-title>Componentes Disponibles</ion-card-title>
          <ion-card-subtitle>Haz clic en cada tarjeta para ver la demo interactiva</ion-card-subtitle>
        </ion-card-header>
        <ion-card-content>
          <ion-grid>
            <ion-row>
              <ion-col size="12" size-md="6" size-lg="4" v-for="comp in components" :key="comp.route">
                <ion-card class="demo-card" @click="goTo(comp.route)">
                  <ion-card-header>
                    <ion-card-title>{{ comp.name }}</ion-card-title>
                    <ion-card-subtitle>{{ comp.description }}</ion-card-subtitle>
                  </ion-card-header>
                  <ion-card-content>
                    <ion-chip color="primary" outline>{{ comp.propsCount }} props</ion-chip>
                    <ion-chip color="secondary" outline>{{ comp.emitsCount }} eventos</ion-chip>
                  </ion-card-content>
                </ion-card>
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
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonChip,
} from '@ionic/vue'
import { useIonRouter } from '@ionic/vue'

const ionRouter = useIonRouter()

const components = [
  { route: '/action-split-button', name: 'ActionSplitButton', description: 'Botón dividido con popover de acciones', propsCount: 9, emitsCount: 3 },
  { route: '/load-button', name: 'LoadButton', description: 'Botón de carga que se expande con mensaje', propsCount: 6, emitsCount: 1 },
  { route: '/list-component', name: 'ListComponent', description: 'Lista/Todo con input, edición y checkbox', propsCount: 3, emitsCount: 1 },
  { route: '/card-alert', name: 'CardAlert', description: 'Tarjeta de alerta con icono, título y subtítulo', propsCount: 3, emitsCount: 0 },
  { route: '/card-options-expand', name: 'CardOptionsExpand', description: 'Tarjeta expandible con bordes animados o sólidos', propsCount: 2, emitsCount: 1 },
  { route: '/card-code', name: 'CardCode', description: 'Tarjeta de código con highlight, copia, lightbox y más', propsCount: 10, emitsCount: 1 },
]

function goTo(route: string) {
  ionRouter.push(route)
}
</script>

<style scoped>
.demo-card {
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.demo-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
</style>
