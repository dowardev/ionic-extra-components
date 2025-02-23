<template>
  <slot name="introduction"> </slot>
  <slot name="examples"> </slot>

  <!-- anatomy -->
  <section v-if="props.anatomy.length">
    <ion-row>
      <ion-col>
        <h2>Anatomía</h2>
      </ion-col>
    </ion-row>

    <ion-row v-for="(item, indexAnatomy) in props.anatomy" :key="indexAnatomy">
      <ion-col>
        <ion-card class="border-1">
          <ion-card-header>
            <ion-card-title>
              <h3>{{ item.name }}</h3>
            </ion-card-title>
          </ion-card-header>

          <ion-card-content>
            <!-- attribute -->
            <ion-list>
              <p>
                <b>Atributo</b>
              </p>

              <p>{{ item.attribute }}</p>
              <hr class="style1" />

              <p>
                <b>Descripción</b>
              </p>

              <p>{{ item.description }}</p>
            </ion-list>
          </ion-card-content>
        </ion-card>
      </ion-col>
    </ion-row>
  </section>

  <!-- props -->
  <section v-if="props.props.length">
    <ion-row>
      <ion-col>
        <h2>Propiedades</h2>
      </ion-col>
    </ion-row>

    <ion-row v-for="(table, index) in props.props" :key="index">
      <ion-col>
        <ion-row>
          <ion-col>
            <ion-card class="border-1">
              <ion-card-header>
                <ion-card-title>
                  {{ table.name }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <ion-list>
                  <p>
                    <b>Descripción</b>
                  </p>
                  <p>{{ table.description }}</p>
                  <hr class="style1" />

                  <p>
                    <b>Atributo</b>
                  </p>
                  <p>{{ table.attribute }}</p>
                  <hr class="style1" />

                  <p>
                    <b>Tipo</b>
                  </p>
                  <p>{{ table.type }}</p>
                  <hr class="style1" />

                  <p>
                    <b>Por defecto</b>
                  </p>
                  <p>{{ table.default }}</p>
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
  attribute: string;
  description: string;
  name: string;
}

interface PropsTableItem {
  name: string;
  description: string;
  attribute: string;
  type: string;
  default: string;
}

const props = withDefaults(
  defineProps<{
    anatomy?: AnatomyItem[];
    props?: PropsTableItem[];
  }>(),
  {
    anatomy: () => [] as AnatomyItem[],
    props: () => [] as PropsTableItem[],
  },
);
</script>
