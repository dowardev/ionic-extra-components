<template>
  <slot name="introduction"> </slot>
  <slot name="examples"> </slot>

  <!-- anatomy -->
  <section v-if="props.anatomy.length">
    <ion-row>
      <ion-col>
        <h2>Anatomia</h2>
      </ion-col>
    </ion-row>

    <ion-row v-for="(item, index) in props.anatomy" :key="index">
      <ion-col>
        <ion-card class="border-1">
          <ion-card-header>
            <ion-card-title>
              <h3>{{ item.header }}</h3>
            </ion-card-title>
          </ion-card-header>

          <ion-card-content>
            <p>{{ item.content }}</p>
          </ion-card-content>
        </ion-card>
      </ion-col>
    </ion-row>
  </section>

  <!-- props -->
  <section v-if="props.propsTable.length">
    <ion-row>
      <ion-col>
        <h2>Propiedades</h2>
      </ion-col>
    </ion-row>

    <ion-row v-for="(table, index) in props.propsTable" :key="index">
      <ion-col>
        <ion-row>
          <ion-col>
            <ion-card class="border-1">
              <ion-card-header>
                <ion-card-title>
                  {{ table.title }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <ion-list v-for="(row, rowIndex) in table.rows" :key="rowIndex">
                  <p>
                    <b>{{ row.label }}</b>
                  </p>
                  <p>{{ row.value }}</p>
                  <hr class="style1" />
                </ion-list>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-col>
    </ion-row>
  </section>
</template>

<script setup lang="ts">
import { IonRow, IonCol } from "@ionic/vue";
import { withDefaults, defineProps } from "vue";

interface AnatomyItem {
  header: string;
  content: string;
}

interface PropTableRow {
  label: string;
  value: string | { active: boolean; type: string; color: string };
}

interface PropsTableItem {
  title: string;
  rows: PropTableRow[];
}

const props = withDefaults(
  defineProps<{
    anatomy?: AnatomyItem[];
    propsTable?: PropsTableItem[];
  }>(),
  {
    anatomy: () => [] as AnatomyItem[],
    propsTable: () => [] as PropsTableItem[],
  },
);
</script>
