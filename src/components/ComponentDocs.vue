<template>
  <slot name="introduction">{{ t("componentDocs.introduction") }}</slot>
  <slot name="examples">{{ t("componentDocs.examples") }}</slot>

  <!-- anatomy -->
  <section v-if="props.anatomy.length">
    <ion-row>
      <ion-col>
        <h2>{{ t("componentDocs.anatomy") }}</h2>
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
                <b>{{ t("componentDocs.attribute") }}</b>
              </p>

              <p>{{ item.attribute }}</p>
              <hr class="style1" />

              <p>
                <b>{{ t("componentDocs.description") }}</b>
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
        <h2>{{ t("componentDocs.properties") }}</h2>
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
                    <b>{{ t("componentDocs.description") }}</b>
                  </p>
                  <p>{{ table.description }}</p>
                  <hr class="style1" />

                  <p>
                    <b>{{ t("componentDocs.attribute") }}</b>
                  </p>
                  <p>{{ table.attribute }}</p>
                  <hr class="style1" />

                  <p>
                    <b>{{ t("componentDocs.type") }}</b>
                  </p>
                  <p>{{ table.type }}</p>
                  <hr class="style1" />

                  <p>
                    <b>{{ t("componentDocs.default") }}</b>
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
import { useI18n } from "vue-i18n";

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

// vars
const { t } = useI18n();
// end vars
</script>
