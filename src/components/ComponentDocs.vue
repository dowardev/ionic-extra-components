<template>
  <slot name="introduction"> </slot>
  <slot name="examples"> </slot>

  <!-- props -->
  <section>
    <ion-row>
      <ion-col>
        <h2>Propiedades</h2>
      </ion-col>
    </ion-row>

    <ion-row>
      <ion-col>
        <ion-row v-for="(table, index) in props.propsTable" :key="index">
          <ion-col>
            <ion-row>
              <ion-col>
                <h3>{{ table.title }}</h3>
              </ion-col>
            </ion-row>

            <table style="border: 1px solid #b3b4b7">
              <tbody>
                <tr
                  v-for="(row, rowIndex) in table.rows"
                  :key="rowIndex"
                  style="border-bottom: 1px solid #b3b3b3"
                >
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>{{ row.label }}</strong>
                  </td>
                  <td class="ion-padding">{{ row.value }}</td>
                </tr>
              </tbody>
            </table>
          </ion-col>
        </ion-row>
      </ion-col>
    </ion-row>
  </section>
</template>

<script setup lang="ts">
import { IonRow, IonCol } from "@ionic/vue";

const props = defineProps({
  propsTable: {
    type: Object,
    required: true,
  },
});
</script>
