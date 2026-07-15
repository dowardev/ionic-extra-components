<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Componentes</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <section class="hero">
        <h1>Vue Demo</h1>
        <p class="hero-subtitle">Componentes interactivos para Ionic Vue</p>
        <ion-badge color="medium" class="hero-badge">{{ components.length }} componentes</ion-badge>
      </section>

      <ion-grid class="demo-grid">
        <ion-row>
          <ion-col
            size="12"
            size-sm="6"
            size-md="4"
            size-lg="3"
            v-for="comp in components"
            :key="comp.route"
          >
            <ion-card button class="demo-card" @click="goTo(comp.route)">
              <ion-card-header>
                <ion-card-title>{{ comp.name }}</ion-card-title>
                <ion-card-subtitle>{{ comp.description }}</ion-card-subtitle>
              </ion-card-header>
              <ion-card-content>
                <ion-badge color="primary">
                  {{ comp.propsCount }} props · {{ comp.emitsCount }} events
                </ion-badge>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>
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
  IonBadge,
} from '@ionic/vue'
import { useIonRouter } from '@ionic/vue'

const ionRouter = useIonRouter()

const components = [
  { route: '/action-split-button', name: 'ActionSplitButton', description: 'Botón dividido con popover de acciones', propsCount: 9, emitsCount: 3 },
  { route: '/card-alert', name: 'CardAlert', description: 'Tarjeta de alerta con icono, título y subtítulo', propsCount: 3, emitsCount: 0 },
  { route: '/card-code', name: 'CardCode', description: 'Tarjeta de código con highlight, copia, lightbox y más', propsCount: 10, emitsCount: 1 },
  { route: '/card-options-expand', name: 'CardOptionsExpand', description: 'Tarjeta expandible con bordes animados o sólidos', propsCount: 2, emitsCount: 1 },
  { route: '/list-component', name: 'ListComponent', description: 'Lista/Todo con input, edición y checkbox', propsCount: 3, emitsCount: 1 },
  { route: '/load-button', name: 'LoadButton', description: 'Botón de carga que se expande con mensaje', propsCount: 6, emitsCount: 1 },
]

function goTo(route: string) {
  ionRouter.push(route)
}
</script>

<style scoped>
.hero {
  text-align: center;
  padding: var(--space-5) 0 var(--space-4);
  max-width: 1200px;
  margin-inline: auto;
}
.hero h1 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 700;
  margin: 0 0 var(--space-2);
}
.hero-subtitle {
  color: var(--ion-color-medium);
  margin: 0 0 var(--space-3);
  font-size: clamp(1rem, 2vw, 1.125rem);
}
.hero-badge {
  font-size: 0.85rem;
  padding: 0.35em 0.75em;
}
.demo-grid {
  max-width: 1200px;
  margin-inline: auto;
}
.demo-card {
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}
.demo-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}
.demo-card:active {
  transform: translateY(0);
}
</style>
