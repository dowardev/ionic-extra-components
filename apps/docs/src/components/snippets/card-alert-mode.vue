<template>
  <ion-page>
    <div>
      <CardAlert>
        <template #icon>
          <ion-icon :icon="alertOutline"></ion-icon>
        </template>
        <template #title>Hola</template>
        <template #sub-title>Mundo</template>
        <template #content>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid quod autem, consequatur inventore quidem minus non culpa nulla fugit quaerat ab, at qui, nesciunt ducimus consectetur illo reiciendis incidunt totam.
        </template>
      </CardAlert>
      <CardAlert mode="ios">
        <template #icon>
          <ion-icon :icon="alertOutline"></ion-icon>
        </template>
        <template #title>Hola</template>
        <template #sub-title>Mundo</template>
        <template #content>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid quod autem, consequatur inventore quidem minus non culpa nulla fugit quaerat ab, at qui, nesciunt ducimus consectetur illo reiciendis incidunt totam.
        </template>
      </CardAlert>
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from "@ionic/vue"
import { alertOutline } from "ionicons/icons"
import { CardAlert } from "ionic-extra-components"
</script>